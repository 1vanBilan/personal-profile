import React from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";

interface HeroSectionProps {
  name: string;
  subheading: string;
  content?: string;
  image: StaticImageData;
  buttons?: {
    text: string;
    onClick?: () => void;
  }[];
  links?: {
    component: React.ReactElement;
    link: string;
  }[];
}

export const HeroSection = ({
  name,
  subheading,
  content,
  image,
  buttons,
  links,
}: HeroSectionProps) => {
  return (
    <section id="home" className="scroll-mt-24 lg:py-6">
      <div
        className="
        relative overflow-hidden
        rounded-2xl border border-white/10
        bg-white/[0.03] p-6 sm:p-10 lg:p-14
      "
      >
        {/* Background Accent */}
        <div
          className="
          pointer-events-none absolute
          -right-32 -top-32
          h-80 w-80 rounded-full
          bg-accent/10 blur-3xl
        "
        />

        <div className="relative">
          {/* Introduction and Image */}
          <div
            className="
            flex flex-col-reverse
            items-center gap-10
            md:flex-row md:justify-between
            md:gap-12
          "
          >
            {/* Introduction */}
            <div
              className="
              flex-1 min-w-0
              text-center md:text-left
            "
            >
              <p
                className="
                mb-5 text-sm font-medium
                uppercase tracking-[0.2em]
                text-accent
              "
              >
                Full Stack Developer
              </p>

              <h1
                className="
                text-4xl font-bold tracking-tight
                sm:text-5xl lg:text-6xl
              "
              >
                Hi, I&apos;m <span className="text-accent">{name}</span>.
              </h1>

              <h2
                className="
                mt-4 text-2xl font-semibold
                text-gray-200 sm:text-3xl
              "
              >
                {subheading}
              </h2>

              {content && (
                <p
                  className="
                  mt-6 max-w-2xl
                  text-base leading-relaxed
                  text-gray-300 sm:text-lg
                "
                >
                  {content}
                </p>
              )}
            </div>

            {/* Profile Image */}
            <div className="shrink-0">
              <div
                className="
                rounded-full border-2
                border-accent/30 p-2
                shadow-[0_0_60px_rgba(0,0,0,0.25)]
              "
              >
                <Image
                  src={image}
                  width={320}
                  height={320}
                  alt={`${name} profile picture`}
                  priority
                  className="
                    h-48 w-48 rounded-full
                    object-cover
                    sm:h-56 sm:w-56
                    lg:h-72 lg:w-72
                  "
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 border-t border-white/10 sm:my-10" />

          {/* Navigation, Social Links and CV */}
          <div
            className="
            flex flex-col items-center gap-6
            lg:flex-row lg:justify-between
          "
          >
            {/* Navigation Buttons */}
            {buttons && buttons.length > 0 && (
              <div
                className="
                flex flex-wrap justify-center
                gap-3 lg:justify-start
              "
              >
                {buttons.map((button) => (
                  <button
                    key={button.text}
                    onClick={button.onClick}
                    className="
                      rounded-full border
                      border-white/10 bg-white/[0.03]
                      px-5 py-2.5 text-sm
                      font-medium text-gray-300
                      transition duration-300
                      hover:border-accent
                      hover:bg-accent hover:text-black
                    "
                  >
                    {button.text}
                  </button>
                ))}
              </div>
            )}

            {/* Social Links and CV */}
            <div
              className="
              flex flex-wrap items-center
              justify-center gap-6
            "
            >
              {links?.map((link) => (
                <Link
                  key={link.link}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition duration-300 hover:opacity-70"
                >
                  {link.component}
                </Link>
              ))}

              <a
                href="/IVAN_BILAN_CV.pdf"
                download
                className="
                  inline-flex items-center gap-3
                  rounded-full bg-accent
                  px-6 py-2.5 text-sm
                  font-semibold text-black
                  transition duration-300
                  hover:opacity-80
                "
              >
                Download CV
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  width="16"
                  height="16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 242.7-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7 288 32zM64 352c-35.3 0-64 28.7-64 64l0 32c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-32c0-35.3-28.7-64-64-64l-101.5 0-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352 64 352zm368 56a24 24 0 1 1 0 48 24 24 0 0 1 0-48z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
