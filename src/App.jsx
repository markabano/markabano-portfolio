import "./App.css";
import { MotionConfig } from "framer-motion";
import Background from "./components/Background";
import LogoLoop from "./components/LogoLoop";
import {
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiFlutter,
} from "react-icons/si";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import AboutMe from "./sections/AboutMe";
import Contact from "./sections/Contact";

export const techLogos = [
  { node: <SiPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiFirebase />, title: "Firebase", href: "https://firebase.google.com" },
  { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev" },
];

function App() {
  return (
    // reducedMotion="user" turns off movement for visitors who ask their
    // device to reduce motion
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen w-full flex-col items-center overflow-x-hidden">
        <Background />

        <Navbar />
        <Home />

        <div className="relative my-8 w-full overflow-hidden text-gray-400">
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={32}
            gap={56}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#0a0a0b"
            ariaLabel="Tech stack"
          />
        </div>

        <Projects />
        <AboutMe />
        <Contact />

        <footer className="mt-8 w-full border-t border-white/10 px-3 py-6">
          <p className="text-center text-xs sm:text-sm text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="text-gray-300">Mark Joseph Abaño</span>. Built
            with React & Tailwind CSS.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
