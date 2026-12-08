import Image, { StaticImageData } from "next/image";
import dayjs, { Dayjs } from "dayjs";

interface ImageProps {
  src: StaticImageData;
  alt: string;
  width: number;
  height: number;
}

interface ExperiencePosition {
  title: string;
  company: string;
  from: Dayjs;
  to: Dayjs | null;
  description: string;
  achievements?: string[];
  technologies?: string[];
  image?: ImageProps;
}

interface ExperienceProps {
  heading: string;
  positions: ExperiencePosition[];
}

const calculateFriendlyDuration = (from: Dayjs, to: Dayjs): string => {
  const duration = to.diff(from, "month");
  const years = Math.floor(duration / 12);
  const months = duration % 12;

  if (years === 0 && months === 0) {
    return "Less than a month";
  }

  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  }

  return parts.join(" ");
};

export const Experience = ({ heading, positions }: ExperienceProps) => {
  return (
    <section id="experience" className="scroll-mt-24">
      <h3 className="text-4xl font-semibold mb-10">{heading}</h3>

      <div className="relative flex flex-col gap-6">
        {positions.map((position) => {
          const isCurrent = position.to === null;
          const endDate = position.to ?? dayjs();

          const duration = calculateFriendlyDuration(position.from, endDate);

          return (
            <article
              key={`${position.company}-${position.title}`}
              className="
                relative rounded-xl border border-white/10
                bg-white/[0.03] p-5 sm:p-6
                transition-colors duration-200
                hover:border-accent/40
              "
            >
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Company logo */}
                {position.image && (
                  <div className="shrink-0 flex items-start">
                    <div className="rounded-lg p-2  ">
                      <Image
                        src={position.image.src}
                        alt={position.image.alt}
                        width={position.image.width}
                        height={position.image.height}
                        className="object-contain"
                      />
                    </div>
                  </div>
                )}

                {/* Position details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h4 className="text-accent text-xl font-semibold">
                        {position.title}
                      </h4>

                      <h5 className="text-lg font-medium mt-1">
                        {position.company}
                      </h5>
                    </div>

                    {isCurrent && (
                      <span
                        className="
                        w-fit rounded-full border border-green-500/30
                        bg-green-500/10 px-3 py-1
                        text-xs font-medium text-green-400
                      "
                      >
                        Current position
                      </span>
                    )}
                  </div>

                  {/* Employment dates */}
                  <p className="text-sm text-gray-400 mt-3">
                    {position.from.format("MMM YYYY")} –{" "}
                    {isCurrent ? "Present" : position.to!.format("MMM YYYY")}
                    <span className="mx-2">·</span>
                    {duration}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-gray-300 leading-relaxed">
                    {position.description}
                  </p>

                  {/* Key achievements */}
                  {position.achievements &&
                    position.achievements.length > 0 && (
                      <div className="mt-5">
                        <h6 className="font-semibold text-sm mb-3">
                          Key achievements
                        </h6>

                        <ul className="space-y-2">
                          {position.achievements.map((achievement, index) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm text-gray-300"
                            >
                              <span className="text-accent mt-0.5">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {/* Technologies */}
                  {position.technologies &&
                    position.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-5">
                        {position.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="
                              rounded-md border border-white/10
                              bg-white/5 px-3 py-1
                              text-xs text-gray-300
                            "
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
