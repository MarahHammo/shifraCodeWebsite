import { Link } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  return (
    <section className="loginPage">
      <div className="loginContainer">
        <div className="loginBox">
          <h1 className="loginTitle">Welcome Back</h1>
          <p className="loginSubtitle">
            Sign in to your account to continue learning
          </p>

          <form className="loginForm">
            <div className="formField">
              <label className="formLabel">Email Address</label>
              <div className="inputWrapper">
                <input
                  className="formInput"
                  type="email"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="formField">
              <label className="formLabel">Password</label>
              <div className="inputWrapper">
                <input
                  className="formInput"
                  type="password"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="formRow">
              <label className="rememberMe">
                <input type="checkbox" className="rememberCheckbox" />
                <span>Remember me</span>
              </label>

              <a href="#" className="forgotPassword">
                Forgot your password?
              </a>
            </div>

            <button type="submit" className="loginButton">
              Login
            </button>

            <div className="divider">
              <span>Or continue with</span>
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
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="signupLink">
                Sign up here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
