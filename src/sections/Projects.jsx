import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Title from "../components/Title";
import RollingGallery from "../components/RollingGallery";
import { glass, chip, btnPrimary, btnSecondary } from "../ui";

const projects = [
  {
    title: "Case Tracking Automation",
    role: "Developer & Team Lead",
    category: "Client Work · SCOREalytics",
    summary:
      "A set of scrapers and spreadsheet automations that support the Litigation team's daily work of finding and tracking legal cases for SCOREalytics, a legal tech startup.",
    problem:
      "Finding court and administrative agency cases meant reading news sites and press releases by hand, then typing case details into tracking sheets one by one.",
    solution:
      "Built web scrapers that collect articles from news and press release sources, plus Google Sheets automations and scripts that speed up entering and checking case data.",
    result:
      "Less time spent searching and retyping, so the team can focus on verifying case details and documents.",
    features: [
      {
        icon: "🔎",
        text: "Web scrapers that gather articles from news and press release sources",
      },
      {
        icon: "📊",
        text: "Google Sheets automations for entering and organizing case data",
      },
      {
        icon: "✅",
        text: "Scripts that help catch missing or inconsistent case details",
      },
      {
        icon: "⚙️",
        text: "Tools shared and used daily by the Litigation team",
      },
    ],
    tech: ["Python", "Google Apps Script", "Node.js", "Google Sheets"],
  },
  {
    title: "TsekSuite",
    role: "Project Lead",
    category: "Fullsuite Internship Project",
    link: "https://fullsuite.tseksuite.com",
    summary:
      "An interactive quiz app built by Fullsuite interns during our On-the-Job Training to modernize internal assessments.",
    problem:
      "Internal assessments needed a simpler, more engaging way to test knowledge across different topics and track how people improve.",
    solution:
      "Led the intern team that designed and built the app, with a React front end and a Node.js/Express API backed by MySQL.",
    result:
      "Deployed live as a quiz platform with timed tests, real-time scoring, admin question management, and progress tracking.",
    features: [
      {
        icon: "📝",
        text: "Interactive quiz system with real-time scoring and feedback",
      },
      { icon: "⚙️", text: "Dynamic question management for admins" },
      {
        icon: "⏱️",
        text: "Timed assessments that simulate real testing environments",
      },
      {
        icon: "📊",
        text: "Performance tracking to monitor improvement over time",
      },
      { icon: "🔐", text: "Secure login with JWT authentication" },
      { icon: "🌐", text: "Responsive interface across all devices" },
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "Zod",
      "JWT",
    ],
  },
  {
    title: "A Tour Action",
    role: "Lead Programmer",
    category: "Capstone Project",
    summary:
      "A cross-platform mobile app built with Flutter and Firebase to promote tourism in Baguio City by helping visitors explore its historical and cultural landmarks.",
    problem:
      "Visitors had no single, interactive way to plan trips around Baguio City's landmarks and learn about them on the spot.",
    solution:
      "Built the Firebase backend for real-time data and integrated the APIs behind AR navigation, 360° panoramic views, maps, and weather.",
    result:
      "A working cross-platform app with personalized itineraries, AR navigation, and immersive previews, delivered as our capstone.",
    features: [
      {
        icon: "📱",
        text: "Personalized itineraries with custom tour route planning",
      },
      {
        icon: "🧭",
        text: "AR navigation showing landmarks based on real-time location",
      },
      {
        icon: "🌄",
        text: "360° panoramic views for immersive destination previews",
      },
      {
        icon: "☁️",
        text: "Firebase integration for secure cloud-based data management",
      },
    ],
    tech: ["Flutter", "Firebase", "AR", "Google Maps", "Weather API"],
    images: [
      "/imgs/1.jpeg",
      "/imgs/2.jpeg",
      "/imgs/3.jpeg",
      "/imgs/4.jpeg",
      "/imgs/5.jpeg",
      "/imgs/6.jpeg",
      "/imgs/7.jpeg",
      "/imgs/8.jpeg",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const storySteps = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "What I Did" },
  { key: "result", label: "Result" },
];

const SectionLabel = ({ icon: Icon, children }) => (
  <div className="mb-4 flex items-center gap-2">
    <Icon className="h-5 w-5 text-orange-400" />
    <h4 className="text-base sm:text-lg font-semibold text-white">
      {children}
    </h4>
  </div>
);

function Projects() {
  return (
    <motion.section
      id="projects"
      className="flex w-full min-w-0 flex-col items-center gap-3 px-2 mb-4 overflow-x-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Title
        name="Featured Projects"
        sub="Automations, systems, and apps I've built and led"
      />

      <motion.div
        className="flex w-full max-w-7xl flex-col gap-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={itemVariants}
            className={`w-full min-w-0 overflow-hidden rounded-3xl sm:rounded-4xl p-4 sm:p-6 lg:p-8 transition-colors duration-300 hover:border-orange-400/30 ${glass}`}
          >
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-400">
                  {project.category}
                </p>
                <h3 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-white break-words">
                  {project.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-orange-400/15 px-3 py-1 text-xs sm:text-sm font-medium text-orange-300">
                  <Star className="h-3.5 w-3.5" />
                  {project.role}
                </span>
              </div>

              {(project.link || project.github) && (
                <div className="flex shrink-0 flex-wrap gap-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnPrimary} px-4 py-2 text-sm`}
                    >
                      Visit Site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnSecondary} px-4 py-2 text-sm`}
                    >
                      <SiGithub className="h-4 w-4" />
                      Code
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Summary */}
            <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-gray-200">
              {project.summary}
            </p>

            {/* Problem / What I Did / Result */}
            <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {storySteps.map(({ key, label }, idx) => (
                <div
                  key={key}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                    {idx + 1}. {label}
                  </p>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-gray-200">
                    {project[key]}
                  </p>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="mt-8">
              <SectionLabel icon={Code2}>Key Features</SectionLabel>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4 transition-colors hover:border-orange-400/30 hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-xl">
                      {feature.icon}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-gray-200">
                      {feature.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Gallery (only when the project has images) */}
            {project.images?.length > 0 && (
              <div className="mt-8 -mx-4 sm:mx-0 min-w-0 overflow-hidden">
                <RollingGallery
                  autoplay={true}
                  pauseOnHover={true}
                  images={project.images}
                />
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-8">
              <SectionLabel icon={Layers}>Tech Stack</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className={chip}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default Projects;
