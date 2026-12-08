import React from "react";

interface SkillCategory {
  title: string;
  description?: string;
  skills: string[];
}

interface SkillsProps {
  heading: string;
  categories: SkillCategory[];
}

export const Skills = ({ heading, categories }: SkillsProps) => {
  return (
    <section id="skills" className="scroll-mt-24">
      <h3 className="text-4xl font-semibold mb-10">{heading}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {categories.map((category) => (
          <article
            key={category.title}
            className="
              rounded-xl border border-white/10
              bg-white/[0.03] p-5 sm:p-6
              transition-colors duration-200
              hover:border-accent/40
            "
          >
            <h4 className="text-accent text-xl font-semibold">
              {category.title}
            </h4>

            {category.description && (
              <p className="text-sm text-gray-400 mt-2">
                {category.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mt-5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    rounded-md border border-white/10
                    bg-white/5 px-3 py-1.5
                    text-sm text-gray-300
                    transition-colors duration-200
                    hover:border-accent/50
                    hover:text-accent
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
