import "./Skills.css";

import {
  FaPython, FaReact, FaDocker, FaGithub, FaJs, FaJava
} from "react-icons/fa";

import {
  SiKalilinux, SiBurpsuite, SiWireshark, SiFastapi,
  SiPostgresql, SiMongodb, SiTailwindcss, SiScikitlearn,
  SiFlask, SiTensorflow
} from "react-icons/si";

function Skills() {
  return (
    <div className="skills">
      <div className="skills-slider">
        <div className="skills-track">
          <FaPython />
          <SiKalilinux />
          <SiBurpsuite />
          <SiWireshark />
          <FaReact />
          <SiFastapi />
          <SiPostgresql />
          <SiMongodb />
          <FaDocker />
          <SiTailwindcss />
          <SiScikitlearn />
          <SiTensorflow />
          <SiFlask />
          <FaGithub />
          <FaJs />
          <FaJava />
        </div>
      </div>
    </div>
  );
}

export default Skills;
