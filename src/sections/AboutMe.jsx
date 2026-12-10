import { motion } from "framer-motion";
import Title from "../components/Title";
import { ExternalLink, CheckCircle2, GraduationCap } from "lucide-react";
import { card, chip, fadeUp } from "../ui";

const experiences = [
  {
    role: "Business Operations Associate",
    team: "Litigation Team · Client: SCOREalytics",
    date: "January 2026 - Present",
    current: true,
    points: [
      "Lead a team of 3 on the Litigation team since May 2026, reviewing our case tracking work for accuracy and consistency.",
      "Identify court and administrative agency cases from news articles and press releases, and track down accurate case metadata and documents.",
      "Built web scrapers, Google Sheets automations, and scripts in Python, Google Apps Script, and Node.js that cut down manual searching and data entry.",
    ],
  },
  {
    role: "Engineering Associate",
    team: "Internship",
    date: "September 2025 - December 2025",
    points: [
      "Led the intern team that built TsekSuite, an internal quiz and assessment app, using React, Node.js, Express, and MySQL.",
      "Contributed to internal systems like the Application Tracking System (ATS) and Suitlifer website, improving UI performance by about 20%.",
      "Helped build the payroll system's backend, automating data processing and computations that cut manual work by about 25%.",
      "Supported deployments on Vercel and Render across development sprints.",
    ],
  },
];

const skillGroups = [
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Sequelize",
      "REST APIs",
      "JWT",
    ],
  },
  {
    label: "Automation",
    items: ["Python", "Google Apps Script", "Web Scraping", "Google Sheets"],
  },
  { label: "Frontend", items: ["React", "Tailwind CSS", "Flutter"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "Render", "Docker"] },
];

// TODO: replace the placeholders with your real details
const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Pangasinan State University Urdaneta Campus",
  years: "2020 - 2026",
};

const certificates = [
  { name: "Computer Systems Servicing NCII", issuer: "TESDA" },
  { name: "TOPCIT (Test of Practical Competency in ICT)", issuer: "DICT" },
  {
    name: "Civil Service Eligibility (Professional)",
    issuer: "Civil Service Commission",
  },
  { name: "Teaching English as a Foreign Language (TEFL)" },
  { name: "Reserve Officers' Training Corps (ROTC)" },
];

const Highlight = ({ children }) => (
  <strong className="text-orange-300">{children}</strong>
);

const CardTitle = ({ children }) => (
  <h2 className="text-2xl md:text-3xl font-semibold text-white">{children}</h2>
);

function AboutMe() {
  return (
    <motion.section
      id="aboutMe"
      className="flex w-full flex-col items-center gap-3 px-2 mb-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <Title name={"About Me"} />

      {/* Intro */}
      <motion.div
        {...fadeUp()}
        className={`${card} w-full max-w-7xl space-y-4 text-gray-200 leading-relaxed`}
      >
        <p>
          Hey there! 👋 I'm <strong>Mark Joseph Abaño</strong>, a developer who
          likes building things that make work faster, whether that's a backend
          system or a script that replaces hours of manual clicking.
        </p>
        <p>
          I started at <strong>Fullsuite</strong> as an engineering intern,
          working on internal systems like the Application Tracking System, the
          Suitlifer website, and a payroll backend, and leading the intern team
          that built <Highlight>TsekSuite</Highlight>.
        </p>
        <p>
          After I was hired, I moved into business operations on the{" "}
          <strong>Litigation team</strong> for{" "}
          <Highlight>SCOREalytics</Highlight>, a legal tech startup. The work is
          finding court and agency cases in the news and getting their details
          right, so I started automating it with scrapers, Google Sheets
          automations, and scripts in{" "}
          <Highlight>Python, Google Apps Script, and Node.js</Highlight>. Since
          May 2026, I've led the team.
        </p>
        <p>
          On the engineering side, I work with{" "}
          <Highlight>Node.js, Express, MySQL, MongoDB, and Firebase</Highlight>{" "}
          for backends and <strong>React</strong> with{" "}
          <strong>Tailwind CSS</strong> for front ends. Outside work, you'll
          find me lifting weights or deep in a history documentary.
        </p>
      </motion.div>

      <div className="grid w-full max-w-7xl grid-cols-1 gap-3 md:grid-cols-3">
        {/* Experience */}
        <motion.div {...fadeUp(0.1)} className={`${card} md:col-span-2`}>
          <CardTitle>Experience</CardTitle>

          <a
            href="https://getfullsuite.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-lg font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            Fullsuite
            <ExternalLink className="h-4 w-4" />
          </a>

          <div className="mt-4 space-y-8 border-l-2 border-orange-400/40 pl-5">
            {experiences.map((exp) => (
              <div key={exp.role} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-orange-400 ring-4 ring-orange-400/20" />
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-orange-300">
                    {exp.role}
                  </h3>
                  {exp.current && (
                    <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs text-green-300">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-300">{exp.team}</p>
                <p className="text-sm text-gray-500">{exp.date}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-200 marker:text-orange-400">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column */}
        <div className="flex flex-col gap-3">
          {/* Skills */}
          <motion.div {...fadeUp(0.2)} className={card}>
            <CardTitle>Skills</CardTitle>
            <div className="mt-4 space-y-4">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-orange-300">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className={chip}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div {...fadeUp(0.25)} className={card}>
            <CardTitle>Education</CardTitle>
            <div className="mt-4 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-gray-100">{education.degree}</p>
                <p className="text-sm text-gray-300">{education.school}</p>
                <p className="text-sm text-gray-500">{education.years}</p>
              </div>
            </div>
          </motion.div>

          {/* Certificates */}
          <motion.div {...fadeUp(0.3)} className={`${card} flex-1`}>
            <CardTitle>Certificates</CardTitle>
            <ul className="mt-4 space-y-3">
              {certificates.map((cert) => (
                <li key={cert.name} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
                  <div>
                    <p className="text-gray-200">{cert.name}</p>
                    {(cert.issuer || cert.year) && (
                      <p className="text-sm text-gray-500">
                        {[cert.issuer, cert.year].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default AboutMe;
