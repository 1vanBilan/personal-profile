import dayjs from "dayjs";
import clearabee from "../../public/clearabee.jpg";
import vpop from "../../public/vpop-pro.png";
import selfEmployed from "../../public/self-employed.jpg";

export const experience = [
  {
    title: "Full Stack Developer",
    company: "VPOP PRO",
    from: dayjs("2025-10-01"),
    to: null,
    description:
      "Back-end-focused Full Stack Developer working on scalable applications deployed across multiple regions. Focused on improving legacy systems, API performance and application reliability.",
    achievements: [
      "Optimised critical APIs within a legacy system.",
      "Developed real-time chat functionality using Socket.IO.",
      "Used AI-assisted development tools to improve development productivity.",
    ],
    technologies: ["Node.js", "TypeScript", "AWS", "Socket.IO", "React"],
    image: {
      src: vpop,
      alt: "VPOP PRO logo",
      width: 60,
      height: 60,
    },
  },
  {
    title: "Full Stack Developer",
    company: "Clearabee",
    from: dayjs("2023-01-23"),
    to: dayjs("2025-10-01"),
    description:
      "Full Stack Developer building scalable backend services with Node.js and AWS, alongside web and mobile applications using React and TypeScript.",
    achievements: [
      "Improved API latency across key endpoints by approximately 16%.",
      "Led a React Native application rewrite, rolled out to over 132 fleet drivers.",
      "Worked on fleet management applications using Google Maps and real-time communication.",
    ],
    technologies: [
      "Node.js",
      "AWS Lambda",
      "S3",
      "SNS",
      "SQS",
      "React",
      "React Native",
      "TypeScript",
      "MySQL",
      "Next.js",
      "WordPress",
    ],
    image: {
      src: clearabee,
      alt: "Clearabee logo",
      width: 60,
      height: 60,
    },
  },
  {
    title: "Front End Developer",
    company: "Freelance",
    from: dayjs("2022-02-01"),
    to: dayjs("2022-11-01"),
    description:
      "Worked as part of a five-person development team, collaborating through paired programming, Git version control and Agile methodologies.",
    technologies: ["React", "JavaScript", "CSS", "Git", "Agile"],
    image: {
      src: selfEmployed,
      alt: "Self Employed logo",
      width: 60,
      height: 60,
    },
  },
];
