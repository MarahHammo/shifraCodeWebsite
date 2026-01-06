import "../styles/contact.css";
import mapImg from "../assets/images/map.png";

export default function Contact() {
  return (
    <section className="contactPage">
      <div className="contactContainer">
        <h1 className="contactTitle">Contact Form</h1>

        <form className="contactForm">
          <div className="formField">
            <label className="formLabel">Full Name</label>
            <input className="formInput" type="text" placeholder="Enter your full name" />
          </div>

          <div className="formField">
            <label className="formLabel">Email Address</label>
            <input className="formInput" type="email" placeholder="Enter your email" />
          </div>

          <div className="formField">
            <label className="formLabel">Message</label>
            <textarea className="formTextarea" placeholder="How can we help you?" rows="5"></textarea>
          </div>

          <button type="submit" className="sendButton">Send Message</button>
        </form>

        <h2 className="sectionTitle">Location</h2>

        <div className="mapCard">
          <img className="mapImage" src={mapImg} alt="Map" />
        </div>

        <div className="addressCard">
          <p className="addressTitle">Visit Our Campus</p>
          <p className="addressText">
            123 Education Street, Learning District, City, State 12345
          </p>
        </div>

        <h2 className="sectionTitle">Social Links</h2>

        <div className="socialRow">
          <a className="socialCircle" href="#" aria-label="Facebook">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a className="socialCircle" href="#" aria-label="Instagram">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a className="socialCircle" href="#" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a className="socialCircle" href="#" aria-label="Twitter">
            <i className="fa-brands fa-twitter"></i>
          </a>
        </div>
      </div>
    </section>
  );
}