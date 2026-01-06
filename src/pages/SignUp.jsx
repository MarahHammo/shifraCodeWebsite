import { Link } from "react-router-dom";
import "../styles/signup.css";

export default function Signup() {
  return (
    <section className="signupPage">
      <div className="signupContainer">
        <div className="signupBox">
          <h1 className="signupTitle">Create Account</h1>
          <p className="signupSubtitle">Join Shifra and start your learning journey</p>

          <form className="signupForm">
            <div className="nameRow">
              <div className="formField">
                <label className="formLabel">First Name</label>
                <div className="inputWrapper">
                  <input className="formInput" type="text" placeholder="First Name" />
                </div>
              </div>

              <div className="formField">
                <label className="formLabel">Last Name</label>
                <div className="inputWrapper">
                  <input className="formInput" type="text" placeholder="Last Name" />
                </div>
              </div>
            </div>

            <div className="formField">
              <label className="formLabel">Email Address</label>
              <div className="inputWrapper">
                <input className="formInput" type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="formField">
              <label className="formLabel">Password</label>
              <div className="inputWrapper">
                <input className="formInput" type="password" placeholder="Enter your password" />
              </div>
            </div>

            <div className="formField">
              <label className="formLabel">Confirm Password</label>
              <div className="inputWrapper">
                <input className="formInput" type="password" placeholder="Confirm your password" />
              </div>
            </div>

            <label className="termsRow">
              <input type="checkbox" className="termsCheckbox" />
              <span>I agree to the Terms and Privacy Policy</span>
            </label>

            <button type="submit" className="signupButton">
              Sign In
            </button>

            <div className="divider">
              <span>Or sign up with</span>
            </div>

            <div className="socialButtons">
              <button type="button" className="socialButton">
                <i className="fa-brands fa-google googleIcon"></i>
                Google
              </button>

              <button type="button" className="socialButton">
                <i className="fa-brands fa-facebook-f facebookIcon"></i>
                Facebook
              </button>
            </div>

            <p className="bottomText">
              Already have an account?{" "}
              <Link to="/login" className="signinLink">
                Sign in here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
