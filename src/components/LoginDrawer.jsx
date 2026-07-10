import "../css/loginDrawer.css";
import { FaTimes, FaEnvelope, FaLock } from "react-icons/fa";

function LoginDrawer({ open, onClose }) {
  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose}></div>

      <div className={`loginDrawer ${open ? "active" : ""}`}>

        <div className="drawerHeader">

          <h2>Welcome Back 👋</h2>

          <button onClick={onClose}>

            <FaTimes />

          </button>

        </div>

        <p className="drawerSubtitle">
          Login to continue shopping at JTG Enterprises.
        </p>

        <div className="inputGroup">

          <FaEnvelope />

          <input
            type="email"
            placeholder="Email Address"
          />

        </div>

        <div className="inputGroup">

          <FaLock />

          <input
            type="password"
            placeholder="Password"
          />

        </div>

        <div className="drawerOptions">

          <label>

            <input type="checkbox" />

            Remember me

          </label>

          <a href="/">Forgot Password?</a>

        </div>

        <button className="loginBtn">

          Login

        </button>

        <div className="divider">

          <span>OR</span>

        </div>

        <button className="otpBtn">

          Continue with OTP

        </button>

        <button className="googleBtn">

          Continue with Google

        </button>

        <p className="registerText">

          New Customer?

          <button>

            Create Account

          </button>

        </p>

      </div>
    </>
  );
}

export default LoginDrawer;