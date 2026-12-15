import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, highlight, description, align = "center" }) => {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-heading">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-slate-400 sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
