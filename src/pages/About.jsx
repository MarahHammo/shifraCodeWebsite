import "../styles/about.css";

export default function About() {
  return (
    <section className="aboutPage">
      <div className="aboutContainer">
        <div className="aboutCard">
          <h2 className="aboutTitle">About Shifra Training Center</h2>

          <p className="aboutText">
            Shifra Training Center is a leading educational institution dedicated to providing high-quality, accessible learning opportunities for professionals and students worldwide.
          </p>

          <p className="aboutText">
            Our mission is to empower learners with cutting-edge skills and knowledge through innovative teaching methods, expert instructors, and personalized learning paths.
          </p>

          <div className="aboutStats">
            <div className="statBox">
              <div className="statValue">500+</div>
              <div className="statLabel">Courses</div>
            </div>

            <div className="statBox">
              <div className="statValue">10k+</div>
              <div className="statLabel">Students</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}