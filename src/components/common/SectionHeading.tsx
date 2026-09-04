interface SectionHeadingProps {
  title: string;
  description?: string;
  headingId?: string;
  as?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  title,
  description,
  headingId,
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <Heading
        id={headingId}
        className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-3 max-w-2xl text-base text-ink-soft sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
