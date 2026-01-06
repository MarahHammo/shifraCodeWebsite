import { Link } from "react-router-dom";
import "../styles/home.css";

import heroBg from "../assets/images/homePage/hero.jpg";

import rec1 from "../assets/images/homePage/p1.jpg";
import rec2 from "../assets/images/homePage/p2.jpg";
import rec3 from "../assets/images/homePage/p3.jpg";

import iconBrowse from "../assets/images/homePage/i1.png";
import iconPath from "../assets/images/homePage/i2.png";
import iconCal from "../assets/images/homePage/i3.png";

const recommendedCourses = [
  {
    id: "react",
    title: "Advanced React Development",
    desc: "Master modern React patterns, hooks, and state management with hands-on projects.",
    img: rec1,
  },
  {
    id: "ds",
    title: "Data Science Fundamentals",
    desc: "Learn Python, statistics, and machine learning for data-driven decision making.",
    img: rec2,
  },
  {
    id: "uiux",
    title: "UX/UI Design Masterclass",
    desc: "Create intuitive user experiences with design thinking and prototyping tools.",
    img: rec3,
  },
];

export default function Home() {
  return (
    <div className="homePage">
      <section className="homeHero">
        <img className="homeHeroBg" src={heroBg} alt="Hero" />
        <div className="homeHeroOverlay" />

        <div className="homeHeroContent">
          <h1>Learning Path AI</h1>
          <p>
            Discover personalized training courses powered by artificial intelligence.
            Build your skills with expert-led sessions
          </p>

          <Link to="/courses" className="homeHeroBtn">
            Get Started
          </Link>
        </div>
      </section>

      <section className="homeRecs">
        <div className="homeContainer">
          <h2>Smart Recommendations</h2>
          <p className="homeSectionHint">Courses recommended just for you</p>

          <div className="homeCardsRow">
            {recommendedCourses.map((c) => (
              <div className="homeCourseCard" key={c.id}>
                <div className="homeCourseImg">
                  <img src={c.img} alt={c.title} />
                </div>

                <div className="homeCourseBody">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>

                  <div className="homeCourseActions">
                    <Link to={`/details`} className="homeBtnOutline">
                      Details
                    </Link>
                    <Link to={`/book`} className="homeBtnPrimary">
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="homeQuick">
        <div className="homeContainer">
          <h2>Quick Access</h2>
          <p className="homeSectionHint">Jump right into your learning journey</p>

          <div className="homeQuickRow">
            <Link to="/courses" className="homeQuickCard">
              <div className="homeQuickIcon">
                <img src={iconBrowse} alt="Browse" />
              </div>
              <h3>Browse All Courses</h3>
              <p>Explore our complete catalog of training programs</p>
            </Link>

            <Link to="/mypath" className="homeQuickCard">
              <div className="homeQuickIcon">
                <img src={iconPath} alt="My Path" />
              </div>
              <h3>My Path</h3>
              <p>Track your progress and continue learning</p>
            </Link>

            <Link to="" className="homeQuickCard">
              <div className="homeQuickIcon">
                <img src={iconCal} alt="Calendar" />
              </div>
              <h3>Calendar</h3>
              <p>View upcoming sessions and events</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}