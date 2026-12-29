export default function SectionHeading({
    eyebrow,
    title,
    highlight,
    description,
    centered = false,
}) {
    return (
        <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
            <p className="mb-5 text-xs font-extrabold tracking-[0.22em] text-[#D99A45]">
                {eyebrow}
            </p>

            <h2 className="font-[Sora] text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#F5F2EA] md:text-5xl lg:text-6xl">
                {title}{" "}
                <span className="text-[#D99A45]">{highlight}</span>
            </h2>

            {description && (
                <p className="mt-6 text-sm leading-8 text-[#A5A29B] md:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}