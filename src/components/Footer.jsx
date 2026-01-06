import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footerTop">
          <div className="footerCol">
            <div className="footerLogo">shifra</div>
            <p className="footerText">
              Empowering your learning journey with AI-driven course recommendations and personalized training paths.
            </p>
          </div>

          <div className="footerCol">
            <h4 className="footerTitle">QUICK LINKS</h4>
            <div className="footerLinks">
              <Link to="/courses">All Courses</Link>
              <Link to="/mypath">My Learning Path</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="footerCol">
            <h4 className="footerTitle">FOLLOW US</h4>
            <div className="footerSocial">
              <a href="#" className="socialIcon">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="socialIcon">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="socialIcon">
                <i className="fa-brands fa-google"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="footerDivider"></div>

        <div className="footerBottom">
          © 2024 Shifra Training Center. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
