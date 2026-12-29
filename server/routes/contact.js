
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Resend } from "resend";
import { z } from "zod";

const router = Router();
const resend = new Resend(process.env.RESEND_API_KEY);

const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[char]);

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
});

const schema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    message: z.string().trim().min(10).max(5000),
    consent: z.literal(true),
    turnstileToken: z.string().min(1),
    website: z.string().max(500).optional().default(""),
});

router.post("/", limiter, async (req, res) => {
    try {
        // Validate form data
        const parsed = schema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                message: "Please check your form details.",
            });
        }

        const {
            name,
            email,
            message,
            consent,
            turnstileToken,
            website,
        } = parsed.data;

        // Honeypot protection
        if (website) {
            return res.status(400).json({
                success: false,
                message: "Invalid submission.",
            });
        }

        // Check environment variables
        if (
            !process.env.TURNSTILE_SECRET_KEY ||
            !process.env.RESEND_API_KEY ||
            !process.env.ADMIN_EMAIL
        ) {
            console.error("Contact form environment variables are missing.");

            return res.status(500).json({
                success: false,
                message: "Server configuration error.",
            });
        }

        // Verify Cloudflare Turnstile
        const captchaResponse = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    secret: process.env.TURNSTILE_SECRET_KEY,
                    response: turnstileToken,
                    remoteip: req.ip || "",
                }),
                signal: AbortSignal.timeout(10000),
            }
        );

        if (!captchaResponse.ok) {
            throw new Error("Turnstile verification service unavailable.");
        }

        const captcha = await captchaResponse.json();

        if (!captcha.success) {
            return res.status(400).json({
                success: false,
                message: "CAPTCHA verification failed. Please try again.",
            });
        }

        // Escape customer details for HTML
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

        // 1. Admin notification email
        const adminEmail = await resend.emails.send({
            from: "SAATHORA <onboarding@resend.dev>",
            to: [process.env.ADMIN_EMAIL],
            replyTo: email,
            subject: `New Website Enquiry from ${name} | SAATHORA`,
            text: `
New enquiry received from SAATHORA website.

Name: ${name}
Email: ${email}
Consent: ${consent ? "Yes" : "No"}

Message:
${message}
      `,
            html: `
        <div style="padding:30px 15px;background:#f3f3f3;font-family:Arial,sans-serif;">
          <div style="max-width:620px;margin:auto;background:#fff;border-radius:14px;overflow:hidden;">
            <div style="background:#101214;padding:30px;text-align:center;">
              <h1 style="margin:0;color:#D99A45;letter-spacing:2px;">SAATHORA</h1>
              <p style="color:#f5f2ea;">TOGETHER, WE BUILD BETTER.</p>
            </div>

            <div style="padding:30px;">
              <h2 style="color:#101214;">New Website Enquiry!</h2>
              <p style="color:#666;line-height:1.7;">
                You have received a new message through your website.
              </p>

              <div style="background:#faf7f1;border-left:4px solid #D99A45;padding:18px;">
                <p><strong>Name:</strong> ${safeName}</p>
                <p><strong>Email:</strong> ${safeEmail}</p>
                <p><strong>Consent:</strong> Yes</p>
              </div>

              <h3>Customer Message</h3>
              <div style="background:#f6f6f6;padding:20px;line-height:1.8;overflow-wrap:anywhere;">
                ${safeMessage}
              </div>

              <p style="color:#777;font-size:13px;">
                Reply directly to this email to respond to the customer.
              </p>
            </div>

            <div style="background:#101214;padding:20px;text-align:center;">
              <p style="color:#D99A45;font-weight:bold;">Together, We Build Better.</p>
              <p style="color:#999;font-size:11px;">SAATHORA | Surat, Gujarat, India</p>
            </div>
          </div>
        </div>
      `,
        });

        if (adminEmail.error) {
            console.error("Admin email error:", adminEmail.error);

            return res.status(500).json({
                success: false,
                message: "Unable to send your enquiry. Please try again.",
            });
        }

        console.log("Admin email sent:", adminEmail.data?.id);

        // 2. Customer confirmation email
        // LOCAL TESTING: Send to your own verified Resend account email.
        const customerEmail = await resend.emails.send({
            from: "SAATHORA <onboarding@resend.dev>",
            to: [process.env.ADMIN_EMAIL],
            replyTo: process.env.ADMIN_EMAIL,
            subject: "Thank You for Contacting SAATHORA!",
            text: `
Hi ${name},

Thank you for reaching out to SAATHORA.

We have successfully received your enquiry.
Our team will review your message and get back to you.

Your message:
${message}

Together, We Build Better.
SAATHORA
Surat, Gujarat, India
      `,
            html: `
        <div style="padding:30px 15px;background:#f3f3f3;font-family:Arial,sans-serif;">
          <div style="max-width:620px;margin:auto;background:#fff;border-radius:14px;overflow:hidden;">
            <div style="background:#101214;padding:35px 25px;text-align:center;">
              <h1 style="margin:0;color:#D99A45;letter-spacing:2px;">SAATHORA</h1>
              <p style="color:#f5f2ea;font-size:12px;">TOGETHER, WE BUILD BETTER.</p>
            </div>

            <div style="padding:35px 30px;">
              <h2 style="color:#101214;">Thank You, ${safeName}!</h2>

              <p style="color:#555;line-height:1.8;">
                Thank you for getting in touch with SAATHORA.
                We are happy to hear from you.
              </p>

              <div style="padding:20px;background:#faf7f1;border-left:4px solid #D99A45;">
                <h3 style="color:#101214;">Your enquiry has been received.</h3>
                <p style="color:#666;line-height:1.7;">
                  Our team will review your message and get back to you.
                </p>
              </div>

              <h3 style="color:#101214;">Your Message</h3>
              <div style="padding:18px;background:#f6f6f6;color:#555;line-height:1.8;overflow-wrap:anywhere;">
                ${safeMessage}
              </div>

              <p style="color:#555;line-height:1.8;margin-top:25px;">
                We look forward to learning more about your business
                and exploring how we can support your journey.
              </p>

              <p style="color:#101214;font-weight:bold;">
                Together, We Build Better.
              </p>
            </div>

            <div style="background:#101214;padding:22px;text-align:center;">
              <p style="color:#D99A45;font-weight:bold;">SAATHORA</p>
              <p style="color:#aaa;font-size:12px;">
                Digital Marketing, AI & Automation Partner
              </p>
              <p style="color:#999;font-size:11px;">
                Surat, Gujarat, India
              </p>
            </div>
          </div>
        </div>
      `,
        });

        if (customerEmail.error) {
            console.error(
                "Customer confirmation email error:",
                customerEmail.error
            );
        } else {
            console.log(
                "Customer confirmation email sent:",
                customerEmail.data?.id
            );
        }

        return res.status(200).json({
            success: true,
            message: "Thank you! Your enquiry has been received successfully.",
        });

    } catch (error) {
        console.error("Contact form error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send your message right now. Please try again.",
        });
    }
});

export default router;
