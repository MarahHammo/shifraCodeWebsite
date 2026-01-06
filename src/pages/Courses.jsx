import { Link } from "react-router-dom";
import "../styles/courses.css";

import img1 from "../assets/images/courses/c1.jpg";
import img2 from "../assets/images/courses/c2.jpg";
import img3 from "../assets/images/courses/c3.jpg";

export default function Courses() {
  const courses = [
    {
      id: "react",
      title: "Advanced React Development",
      desc: "Master modern React patterns, hooks, and state management with hands-on projects.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Beginner",
      format: "In-person",
      rating: "4.7",
      img: img1,
    },
    {
      id: "ds",
      title: "Data Science Fundamentals",
      desc: "Learn Python, statistics, and machine learning for data-driven decision making.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Beginner",
      format: "Online",
      rating: "4.7",
      img: img2,
    },
    {
      id: "uiux",
      title: "UX/UI Design Masterclass",
      desc: "Create intuitive user experiences with design thinking and prototyping tools.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Advanced",
      format: "Online",
      rating: "4.7",
      img: img3,
    },
    {
      id: "ds2",
      title: "Data Science Fundamentals",
      desc: "Learn Python, statistics, and machine learning for data-driven decision making.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Beginner",
      format: "Online",
      rating: "4.7",
      img: img1,
    },
    {
      id: "ds3",
      title: "Data Science Fundamentals",
      desc: "Learn Python, statistics, and machine learning for data-driven decision making.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Beginner",
      format: "Online",
      rating: "4.7",
      img: img1,
    },
    {
      id: "uiux2",
      title: "UX/UI Design Masterclass",
      desc: "Create intuitive user experiences with design thinking and prototyping tools.",
      instructor: "Dr. Michael Chen",
      weeks: "8 weeks",
      level: "Advanced",
      format: "Online",
      rating: "4.7",
      img: img1,
    },
  ];

  return (
    <section className="coursesPage">
      <div className="coursesContainer">
        <div className="coursesHeader">
          <h1 className="coursesTitle">All Courses</h1>
          <p className="coursesSubtitle">Discover the perfect course to advance your career</p>
        </div>

        <div className="coursesFilters">
          <div className="filterItem">
            <label className="filterLabel">Category</label>
            <select className="filterSelect">
              <option>All Category</option>
              <option>Development</option>
              <option>Data</option>
              <option>Design</option>
            </select>
          </div>

          <div className="filterItem">
            <label className="filterLabel">Level</label>
            <select className="filterSelect">
              <option>All Levels</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="filterItem">
            <label className="filterLabel">Format</label>
            <select className="filterSelect">
              <option>All Format</option>
              <option>Online</option>
              <option>In-person</option>
            </select>
          </div>

          <div className="filterItem">
            <label className="filterLabel">Format</label>
            <select className="filterSelect">
              <option>Most Popular</option>
              <option>Newest</option>
              <option>Price: Low</option>
              <option>Price: High</option>
            </select>
          </div>
        </div>

        <div className="coursesList">
          {courses.map((c) => (
            <div className="courseCard" key={c.id}>
              <div className="cardTop">
                <img className="cardImg" src={c.img} alt={c.title} />
                <div className="ratingBadge">
                  <i className="fa-solid fa-star"></i>
                  <span className="ratingText">{c.rating}</span>
                </div>
              </div>

              <div className="cardBody">
                <h3 className="cardTitle">{c.title}</h3>
                <p className="cardDesc">{c.desc}</p>

                <div className="cardMeta">
                  <span className="metaLeft">{c.instructor}</span>
                  <span className="metaRight">{c.weeks}</span>
                </div>

                <div className="cardTags">
                  <span className={`tag tagLevel ${c.level === "Advanced" ? "tagAdvanced" : "tagBeginner"}`}>
                    {c.level}
                  </span>

                  <span className={`tag tagFormat ${c.format === "Online" ? "tagOnline" : "tagInPerson"}`}>
                    {c.format}
                  </span>
                </div>

                <div className="cardActions">
                  <Link to={`/details`} className="btn detailsBtn">
                    Details
                  </Link>

                  <Link to={`/book`} className="btn bookBtn">
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}