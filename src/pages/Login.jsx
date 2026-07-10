import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShoppingBag,
} from "react-icons/fa";

import "../css/login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Firebase login will be connected later

    console.log(formData);

    navigate("/");
  };

  return (
    <section className="login-page">

      <div className="login-card">

        <div className="login-header">

          <FaShoppingBag className="login-logo" />

          <h1>Welcome Back</h1>

          <p>Login to your JTG Enterprises account</p>

        </div>

        <form onSubmit={handleSubmit}>

          {/* Email */}

          <div className="input-group">

            <FaEnvelope />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          {/* Password */}

          <div className="input-group">

            <FaLock />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          {/* Options */}

          <div className="login-options">

            <label>

              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />

              Remember Me

            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          {/* Login */}

          <button
            className="login-btn"
            type="submit"
          >
            Login
          </button>

        </form>

        <div className="divider">

          <span>OR</span>

        </div>

        <button className="google-btn">

          Continue with Google

        </button>

        <div className="register-link">

          Don't have an account?

          <Link to="/register">

            Register

          </Link>

        </div>

      </div>

    </section>
  );
}

export default Login;