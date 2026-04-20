import UnicornScene from "unicornstudio-react";
import "./Hero.css";

export default function Hero() {
  return (
    <div className="hero" id="hero">
      <UnicornScene
        projectId="kLM3mnmLXnAU5DHNMhUN"
        width="100%"
        height="900px"
        scale={1}
        dpi={1.5}
        sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.3/dist/unicornStudio.umd.js"
      />
      <div className="content">
        <div className="hero-text">
          <h1 className="hero-name">Thangamani M</h1>
          <p className="hero-title">Cybersecurity Engineer · AI Security Builder · Ethical Hacker</p>
          <p className="hero-sub">B.E. CSE (Cybersecurity) · Arunai Engineering College · 2023–2027</p>
        </div>
        <div className="buttn">
          <a href="#contact">Contact Me</a>
          <a href="#about">Who I Am</a>
        </div>
      </div>
    </div>
  );
}
