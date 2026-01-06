import { Link } from "react-router-dom";
import "../styles/details.css";

import coverImg from "../assets/images/courses/c1.jpg";
import s2 from "../assets/images/courses/c2.jpg";
import s3 from "../assets/images/homePage/p3.jpg";

export default function Details() {
  const suggested = [
    {
      id: "react",
      title: "Advanced React Development",
      desc: "Master modern React patterns, hooks, and state management with hands-on projects.",
      img: coverImg,
    },
    {
      id: "ds",
      title: "Data Science Fundamentals",
      desc: "Learn Python, statistics, and machine learning for data-driven decision making.",
      img: s2,
    },
    {
      id: "uiux",
      title: "UX/UI Design Masterclass",
      desc: "Create intuitive user experiences with design thinking and prototyping tools.",
      img: s3,
    },
  ];

  return (
    <section className="detailsPage">
      <div className="detailsContainer">
        <h1 className="pageTitle">Course Details</h1>

        <div className="topRow">
          <div className="mainCard">
            <div className="coverWrap">
              <img className="coverImg" src={coverImg} alt="Course cover" />
            </div>

            <h2 className="courseTitle">Advanced React Development</h2>

            <p className="courseMiniMeta">
              Sarah Johnson•4.9 ★•8 weeks
            </p>

            <div className="price">$299</div>

            <h3 className="sectionTitle">Course Description</h3>
            <p className="courseDesc">
              Learn Python, statistics, and machine learning for data-driven decision making. This course
              provides hands-on experience with real datasets and industry-standard tools.
            </p>

            <h3 className="sectionTitle">Suggested Courses</h3>

            <div className="suggestedList">
              {suggested.map((c) => (
                <div className="suggestCard" key={c.id}>
                  <div className="suggestImgWrap">
                    <img className="suggestImg" src={c.img} alt={c.title} />
                  </div>

                  <div className="suggestBody">
                    <h4 className="suggestTitle">{c.title}</h4>
                    <p className="suggestDesc">{c.desc}</p>

                    <div className="suggestActions">
                      <Link to={`/details`} className="suggestBtn detailsBtn">
                        Details
                      </Link>
                      <Link to={`/book`} className="suggestBtn bookBtn">
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sideCol">
            <div className="scheduleCard">
              <h3 className="sideTitle">Schedule</h3>

              <div className="scheduleBlock">
                <div className="sideLabel">Next Session</div>
                <div className="sideValue">
                  Monday, Jan 15 • 2:00 PM - 4:00 PM
                </div>
              </div>

              <button className="sideBtn lightBtn">
                Add to Calendar
              </button>

              <div className="reminderBox">
                <i className="fa-regular fa-bell"></i>
                <span className="reminderText">Reminder will be sent 24h before course</span>
              </div>
            </div>

            <div className="registerCard">
              <h3 className="sideTitle">Registration</h3>
              <div className="regPrice">$499</div>
              <button className="regBtn">Register Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}