import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {
  const [flip, setFlip] = useState(false);

  return (
    <div className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div
          className="photo-card"
          onClick={() => setFlip(!flip)}
        >
          <div className={flip ? "photo-inner flip" : "photo-inner"}>
            <div className="photo-front">
              <img src="/profile.jpg" alt="Thangamani M" />
            </div>
            <div className="photo-back">
              <img src="/profile2.jpg" alt="Thangamani M" />
            </div>
          </div>
        </div>

        <div className="text-about">
          <p>
            Hey, I'm <strong>Thangamani M</strong> — a Cybersecurity Engineering student at Arunai Engineering College (2023–2027)
            with a passion for ethical hacking, AI-powered security, and dark web intelligence.
            I follow a <em>"Build to Defend"</em> mindset — I understand how attacks work by building
            tools to stop them. I've built AEGISYN (deepfake detection), VANSYNTIX (dark web threat intel),
            and OmniTraXpert (AI fraud ring detection). I'm active in CTF competitions, hackathons,
            and always looking for internship opportunities in cybersecurity & AI security.
          </p>
          <div className="about-links">
            <a href="https://tryhackme.com/p/thangamanim2211" target="_blank" rel="noreferrer">TryHackMe</a>
            <a href="https://profile.hackthebox.com/" target="_blank" rel="noreferrer">HackTheBox</a>
            <a href="https://www.hackerrank.com/profile/thangamanim2211" target="_blank" rel="noreferrer">HackerRank</a>
          </div>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;
