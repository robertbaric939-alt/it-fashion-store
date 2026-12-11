import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  function validate() {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Enter a valid email.";
    if (!password) newErrors.password = "Password is required.";
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError(null);

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      const user = await login(email.trim(), password, remember);
      console.log("Logged in:", user);
      navigate(location.state?.from || "/");
    } catch (err) {
      console.error(err);
      setServerError(
        err.message === "Invalid credentials."
          ? "Wrong email or password."
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Login" }]} />
      <h1 className="page-title">Login</h1>

      <form className="form-box" onSubmit={handleSubmit} noValidate>
        {location.state?.registered && (
          <p className="form-success">Account created! You can log in now.</p>
        )}
        {location.state?.message && <p className="form-info">{location.state.message}</p>}

        <label className="field">
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <label className="field">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </label>

        <div className="form-options">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            className="link-muted"
            onClick={() => setInfo("Please contact customer support to reset your password.")}
          >
            Forgot password?
          </button>
        </div>

        {info && <p className="form-info">{info}</p>}
        {serverError && <p className="form-error">{serverError}</p>}

        <button type="submit" className="btn btn-dark btn-block btn-large" disabled={loading}>
          {loading ? "LOGGING IN..." : "LOGIN"}
        </button>

        <p className="form-footer">
          Or <Link to="/register">Create an Account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
