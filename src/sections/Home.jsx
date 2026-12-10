import { motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { glass, chip, btnPrimary, btnSecondary, fadeUp } from "../ui";

const focusAreas = ["Python", "Node.js", "Google Apps Script", "React"];

function Home() {
  return (
    <motion.section
      id="home"
      className="flex w-full justify-center px-2 sm:px-4"
      {...fadeUp()}
    >
      <div
        className={`grid w-full max-w-7xl grid-cols-1 items-center gap-8 mt-20 rounded-4xl p-6 sm:p-10 md:grid-cols-2 ${glass}`}
      >
        {/* Text Section */}
        <motion.div
          {...fadeUp(0.2)}
          className="order-2 md:order-1 flex flex-col items-center text-center md:items-start md:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs sm:text-sm text-gray-200">
            <Briefcase className="h-4 w-4 text-orange-300" />
            Team Lead, Litigation Operations @ Fullsuite
          </span>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold leading-tight text-white break-words">
            MARK JOSEPH E.{" "}
            <span className="bg-gradient-to-tl from-red-500 to-orange-300 bg-clip-text text-transparent">
              ABAÑO
            </span>
          </h1>

          <p className="mt-3 text-lg sm:text-xl font-medium text-gray-100">
            Developer building automations and backend systems that take
            manual work off people's plates.
          </p>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-300">
            I lead the Litigation team at Fullsuite for{" "}
            <strong className="text-gray-100">SCOREalytics</strong>, a legal
            tech startup, where I write the scrapers and scripts behind our
            case tracking work.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {focusAreas.map((tech) => (
              <span key={tech} className={chip}>
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={btnPrimary}
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={btnSecondary}
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          {...fadeUp(0.4)}
          className="order-1 md:order-2 flex items-center justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-4xl bg-gradient-to-tl from-red-500/40 to-orange-300/40 blur-2xl" />
            <img
              src="/imgs/profile.jpeg"
              alt="Mark Joseph Abaño"
              className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-96 lg:w-96 rounded-4xl border border-white/20 object-cover shadow-xl"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Home;
