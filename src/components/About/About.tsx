import React from "react";
import Image from "next/image";
import avatar from "../../../public/ivan-bilan.jpg";

interface AboutProps {
  heading: string;
  content: string;
  highlights?: string[];
}

export const About = ({ heading, content, highlights = [] }: AboutProps) => {
  return (
    <section id="about" className="scroll-mt-10">
      <h3 className="text-4xl font-semibold mb-10">{heading}</h3>

      <article
        className="
        rounded-xl border border-white/10
        bg-white/[0.03] p-5 sm:p-8
      "
      >
        <div
          className="
          flex flex-col-reverse
          md:flex-row md:items-start
          gap-8 md:gap-12
        "
        >
          {/* About content */}
          <div className="flex-1 min-w-0">
            <p
              className="
              text-base sm:text-lg text-gray-300
              leading-relaxed whitespace-pre-line
            "
            >
              {content}
            </p>

            {/* Professional highlights */}
            {highlights.length > 0 && (
              <div className="mt-8">
                <h4
                  className="
                  text-accent text-lg font-semibold mb-4
                "
                >
                  What I bring
                </h4>

                <ul className="space-y-3">
                  {highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="
                        flex items-start gap-3
                        text-gray-300 text-sm sm:text-base
                      "
                    >
                      <span className="text-accent mt-0.5">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Profile image */}
          <div
            className="
            shrink-0 flex justify-center
            md:justify-end
          "
          >
            <div
              className="
              rounded-full border-2 border-accent/30
              p-1.5
            "
            >
              <Image
                src={avatar}
                alt="Ivan Bilan"
                width={220}
                height={220}
                priority
                className="
                  rounded-full object-cover
                  w-40 h-40 sm:w-48 sm:h-48
                  md:w-52 md:h-52
                "
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
