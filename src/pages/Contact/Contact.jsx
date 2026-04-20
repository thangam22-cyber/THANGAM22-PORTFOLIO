import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            Open to internships, research collabs, CTF teams, and cybersecurity projects.
            Feel free to reach out!
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon"/>
            <span>m.thangamani818@gmail.com</span>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon"/>
            <span>+91 8015169841</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon"/>
            <span>Tiruvannamalai, Tamil Nadu, India</span>
          </div>

        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;
