import "./Project.css";

const projects = [
  {
    title: "VANSYNTIX",
    img: null,
    emoji: "🕵️",
    desc: "AI-powered dark web threat intelligence system with real-time leak detection, NLP risk scoring, and fake marketplace detection.",
    skills: ["Python", "FastAPI", "spaCy", "PostgreSQL", "Docker"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  },
  {
    title: "AEGISYN",
    img: null,
    emoji: "🤖",
    desc: "Real-time deepfake image detection system using MobileNetV2 with Flask backend delivering confidence scores via web UI.",
    skills: ["Python", "TensorFlow", "MobileNetV2", "Flask"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  },
  {
    title: "OmniTraXpert",
    img: null,
    emoji: "🏦",
    desc: "AI-powered mule account fraud ring detection system for banking. Built for Cognizant Technoverse 2026.",
    skills: ["React", "FastAPI", "LangGraph", "NetworkX", "Cytoscape.js"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  },
  {
    title: "CryptoShield",
    img: null,
    emoji: "🔐",
    desc: "AES & RSA Python modules for secure encryption, decryption, and data integrity verification.",
    skills: ["Python", "PyCryptodome"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  },
  {
    title: "SecureWall",
    img: null,
    emoji: "🔥",
    desc: "Custom Python-based personal firewall with rule-based traffic filtering and real-time suspicious activity detection.",
    skills: ["Python", "Scapy", "Socket"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  },
  {
    title: "EduNovaX",
    img: null,
    emoji: "📚",
    desc: "Low-bandwidth remote classroom system with audio-first live classes. Selected for Smart India Hackathon (college level).",
    skills: ["Flutter", "Dart", "Firebase"],
    github: "https://github.com/thangam22-cyber",
    demo: null
  }
];

export default function Project() {
  return (
    <section className="project reveal" id="project">

      <div className="title">
        <h2>Projects</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-emoji">{project.emoji}</div>

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>{skill}</a>
              ))}
            </div>

            <div className="btns">
              <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                <i className="fab fa-github"></i> GitHub
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn">
                  <i className="fas fa-external-link-alt"></i> Live Demo
                </a>
              )}
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}
