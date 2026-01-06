import "../styles/myPath.css";
import aiIcon from "../assets/images/AI.png";

export default function MyPath() {
  const courses = [
    { id: 1, title: "React Fundamentals", weeks: "2 weeks", button: "Review", status: "done" },
    { id: 2, title: "Advanced React Development", weeks: "8 weeks", button: "Continue →", status: "active" },
    { id: 3, title: "Portfolio Project", weeks: "3 weeks", button: "Continue →", status: "pending" },
    { id: 4, title: "UI/UX Design Principles", weeks: "6 weeks", button: "Continue →", status: "pending", highlight: true },
  ];

  return (
    <section className="myPathPage">
      <div className="myPathContainer">
        <h1 className="myPathTitle">My Learning Path</h1>

        <div className="assistantCard">
          <div className="assistantIcon">
            <img src={aiIcon} alt="AI" />
          </div>
          <div className="assistantInfo">
            <h3 className="assistantTitle">Your AI Learning Assistant</h3>
            <p className="assistantText">
              Personalized path based on your goals and learning preferences. Our AI continuously
              adapts your curriculum to match your progress and interests.
            </p>
          </div>
        </div>

        <div className="progressCard">
          <div className="summaryRow">
            <div className="summaryBox">
              <div className="summaryValue">4</div>
              <div className="summaryLabel">Courses</div>
            </div>
            <div className="summaryBox">
              <div className="summaryValue">12</div>
              <div className="summaryLabel">Weeks</div>
            </div>
            <div className="summaryBox">
              <div className="summaryValue">35%</div>
              <div className="summaryLabel">Progress</div>
            </div>
          </div>

          <div className="progressHeader">
            <span className="progressTitle">Overall Progress</span>
            <span className="progressPercent">35%</span>
          </div>

          <div className="progressTrack">
            <div className="progressFill" style={{ width: "35%" }} />
          </div>

          <div className="milestoneBox">
            <span className="milestoneLabel">Next milestone:</span>
            <span className="milestoneText">Complete React hooks section</span>
          </div>
        </div>

        <div className="coursesList">
          {courses.map((c) => (
            <div className="courseRow" key={c.id}>
              <div className={`statusIcon ${c.status}`}>
                {c.status === "done" && <i className="fa-solid fa-check"></i>}
                {c.status === "active" && (
                  <span className="innerCircle active">
                    <i className="fa-solid fa-play"></i>
                  </span>
                )}
                {c.status === "pending" && (
                  <span className="innerCircle pending">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                )}
              </div>

              <div className="courseInfo">
                <div className="courseName">{c.title}</div>
                <div className="courseMeta">
                  <span className="metaDot">-</span>
                  <span className="metaText">{c.weeks}</span>
                  <span className="metaDot">-</span>
                  <span className="metaTag">Course</span>
                </div>
              </div>

              <button className={`courseBtn ${c.highlight ? "active" : ""}`}>
                {c.button}
              </button>
            </div>
          ))}
        </div>

        <div className="suggestionCard">
          <div className="suggestionIcon">
            <img src={aiIcon} alt="AI" />
          </div>
          <div className="suggestionInfo">
            <h3 className="suggestionTitle">AI Suggestion</h3>
            <p className="suggestionText">
              Based on your progress in React development, consider taking a UI/UX Design course
              next to complement your technical skills. This will help you create more user-friendly
              and visually appealing applications.
            </p>

            <button className="suggestionBtn">View Recommended Course</button>
          </div>
        </div>
      </div>
    </section>
  );
}