export default function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const isCenter = align === "center";
  return (
    <div className={`mb-10 ${isCenter ? "text-center flex flex-col items-center" : ""}`}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-bold text-slate-100 md:text-4xl">{title}</h2>
      {description ? (
        <p className={`mt-3 max-w-2xl text-slate-400 ${isCenter ? "mx-auto" : ""}`}>{description}</p>
      ) : null}
    </div>
  );
}
