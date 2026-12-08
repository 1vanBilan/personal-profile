import React from "react";
import Image, { StaticImageData } from "next/image";
import { Dayjs } from "dayjs";

interface ImageProps {
  src: StaticImageData;
  alt: string;
  width: number;
  height: number;
}

interface EducationItem {
  title: string;
  institution: string;
  from: Dayjs;
  to: Dayjs | null;
  description?: string;
  image?: ImageProps;
}

interface Language {
  name: string;
  proficiency: string;
}

interface AdditionalInfo {
  location?: string;
  workEligibility?: string;
  interests?: string[];
}

interface EducationProps {
  heading: string;
  education: EducationItem[];
  languages?: Language[];
  additionalInfo?: AdditionalInfo;
}

export const Education = ({
  heading,
  education,
  languages = [],
  additionalInfo,
}: EducationProps) => {
  return (
    <section id="education" className="scroll-mt-24">
      <h3 className="text-4xl font-semibold mb-10">{heading}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Education */}
        <article
          className="
          rounded-xl border border-white/10
          bg-white/[0.03] p-5 sm:p-6
        "
        >
          <h4 className="text-accent text-xl font-semibold mb-5">Education</h4>

          <div className="flex flex-col gap-6">
            {education.map((item) => (
              <div
                key={`${item.institution}-${item.title}`}
                className="flex items-start gap-4"
              >
                {item.image && (
                  <div
                    className="
                    shrink-0 rounded-lg bg-white p-2
                  "
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      className="object-contain"
                    />
                  </div>
                )}

                <div className="min-w-0">
                  <h5 className="font-semibold text-base">{item.title}</h5>

                  <p className="text-gray-300 mt-1">{item.institution}</p>

                  <p className="text-sm text-gray-400 mt-2">
                    {item.from.format("YYYY")} –{" "}
                    {item.to?.format("YYYY") ?? "Present"}
                  </p>

                  {item.description && (
                    <p
                      className="
                      text-sm text-gray-400 mt-3 leading-relaxed
                    "
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Languages */}
        {languages.length > 0 && (
          <article
            className="
            rounded-xl border border-white/10
            bg-white/[0.03] p-5 sm:p-6
          "
          >
            <h4 className="text-accent text-xl font-semibold mb-5">
              Languages
            </h4>

            <div className="flex flex-col gap-5">
              {languages.map((language) => (
                <div
                  key={language.name}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="font-medium">{language.name}</span>

                  <span
                    className="
                    rounded-md border border-white/10
                    bg-white/5 px-3 py-1.5
                    text-sm text-gray-300
                  "
                  >
                    {language.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </article>
        )}

        {/* Additional information */}
        {additionalInfo && (
          <article
            className="
            md:col-span-2
            rounded-xl border border-white/10
            bg-white/[0.03] p-5 sm:p-6
          "
          >
            <h4 className="text-accent text-xl font-semibold mb-5">
              Additional Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {additionalInfo.location && (
                <div>
                  <p className="text-sm text-gray-400 mb-1">Location</p>
                  <p className="font-medium">{additionalInfo.location}</p>
                </div>
              )}

              {additionalInfo.workEligibility && (
                <div>
                  <p className="text-sm text-gray-400 mb-1">Work eligibility</p>
                  <p className="font-medium">
                    {additionalInfo.workEligibility}
                  </p>
                </div>
              )}
            </div>

            {additionalInfo.interests &&
              additionalInfo.interests.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm text-gray-400 mb-3">Interests</p>

                  <div className="flex flex-wrap gap-2">
                    {additionalInfo.interests.map((interest) => (
                      <span
                        key={interest}
                        className="
                          rounded-md border border-white/10
                          bg-white/5 px-3 py-1.5
                          text-sm text-gray-300
                        "
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </article>
        )}
      </div>
    </section>
  );
};
