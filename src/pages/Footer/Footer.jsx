import "./Footer.css"
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiTryhackme, SiHackthebox } from "react-icons/si";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Thangamani M · Cybersecurity Engineer</p>

        <div className="social-icons">
          <a href="https://github.com/thangam22-cyber" target="_blank" rel="noreferrer"><FaGithub/></a>
          <a href="https://linkedin.com/in/thangam22" target="_blank" rel="noreferrer"><FaLinkedin/></a>
          <a href="https://instagram.com/thangam_22x" target="_blank" rel="noreferrer"><FaInstagram/></a>
          <a href="https://tryhackme.com/p/thangamanim2211" target="_blank" rel="noreferrer"><SiTryhackme/></a>
          <a href="https://profile.hackthebox.com/" target="_blank" rel="noreferrer"><SiHackthebox/></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
