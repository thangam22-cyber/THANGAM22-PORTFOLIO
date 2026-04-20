import "./Services.css"
import { FaShieldAlt, FaRobot, FaSearch } from "react-icons/fa";
import { SiHackthebox } from "react-icons/si";

function Services() {
  return (
    <div className="services" id="serv">

      <div className="title">
        <h2>What I Do</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <FaShieldAlt className="service-icon"/>
          <h3>Penetration Testing</h3>
          <p>Web & network security assessments, vulnerability scanning, and exploitation using Burp Suite, Nmap, Metasploit, and Wireshark.</p>
        </div>

        <div className="service-card">
          <FaRobot className="service-icon"/>
          <h3>AI Security Systems</h3>
          <p>Building AI-powered security tools — deepfake detection, fraud ring analysis, dark web threat intelligence, and LLM-based threat detection.</p>
        </div>

        <div className="service-card">
          <FaSearch className="service-icon"/>
          <h3>Digital Forensics & OSINT</h3>
          <p>CTF challenge solving, log analysis, dark web monitoring, steganography, and open-source intelligence gathering for threat hunting.</p>
        </div>

      </div>

    </div>
  )
}

export default Services;
