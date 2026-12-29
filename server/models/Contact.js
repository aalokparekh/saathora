
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            maxlength: 254,
        },

        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 5000,
        },

        consent: {
            type: Boolean,
            required: true,
            validate: {
                validator: (value) => value === true,
                message: "Consent is required.",
            },
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

export default mongoose.model("Contact", contactSchema);
