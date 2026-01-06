import "../styles/book.css";
import courseImg from "../assets/images/book.jpg";

export default function Book() {
  return (
    <section className="bookPage">
      <div className="bookContainer">
        <h1 className="bookTitle">Registration</h1>

        <div className="bookLayout">
          <div className="bookLeft">
            <div className="bookSection">
              <h3 className="sectionTitle">Personal Info</h3>

              <div className="formField">
                <label className="formLabel">Full Name</label>
                <input className="formInput" type="text" placeholder="Enter your full name" />
              </div>

              <div className="formField">
                <label className="formLabel">Email Address</label>
                <input className="formInput" type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="bookSection">
              <h3 className="sectionTitle">Payment Method</h3>

              <label className="payRow">
                <span className="payLeft">
                  <input className="payRadio" type="radio" name="pay" defaultChecked />
                  <span className="payIcon">
                    <i className="fa-regular fa-credit-card"></i>
                  </span>
                  <span className="payText">Credit/Debit Card</span>
                </span>
              </label>

              <label className="payRow">
                <span className="payLeft">
                  <input className="payRadio" type="radio" name="pay" />
                  <span className="payIcon paypal">
                    <i className="fa-brands fa-paypal"></i>
                  </span>
                  <span className="payText">PayPal</span>
                </span>
              </label>
            </div>

            <div className="bookSection">
              <h3 className="sectionTitle">Preferences</h3>

              <div className="prefRow">
                <div className="prefInfo">
                  <div className="prefTitle">Add to Calendar</div>
                  <div className="prefText">Automatically add sessions to your calendar</div>
                </div>

                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="prefRow">
                <div className="prefInfo">
                  <div className="prefTitle">Smart Reminders</div>
                  <div className="prefText">Get notifications 24h before sessions</div>
                </div>

                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
            </div>

            <div className="bookSection">
              <h3 className="sectionTitle">Confirmation</h3>
              <button className="confirmBtn">Confirm Registration</button>
            </div>
          </div>

          <div className="bookRight">
            <div className="courseCard">
              <img className="courseImg" src={courseImg} alt="Course" />
              <div className="courseBody">
                <h3 className="courseTitleCard">Advanced React Development</h3>
                <p className="courseDesc">
                  Master modern React patterns, hooks, and state management with hands-on projects.
                </p>

                <div className="courseMeta">
                  <span className="courseAuthor">Dr. Michael Chen</span>
                  <span className="courseWeeks">8 weeks</span>
                </div>
              </div>
            </div>

            <div className="totalRow">
              <span className="totalLabel">Total:</span>
              <span className="totalValue">$249</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
