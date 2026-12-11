import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/apiClient.js";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

const DRAFT_KEY = "registerDraft";
// 8-25 znakova, bar 1 broj, 1 veliko i 1 malo slovo
const PASSWORD_RULE = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,25}$/;

function loadDraft() {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY)) || {};
  } catch {
    return {};
  }
}

function Register() {
  const navigate = useNavigate();
  const draft = loadDraft();

  const [email, setEmail] = useState(draft.email || "");
  const [birthDate, setBirthDate] = useState(draft.birthDate || "");
  const [password, setPassword] = useState("");
  const [promotions, setPromotions] = useState(draft.promotions || false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [loading, setLoading] = useState(false);

  // privremeni podaci iz forme (bez lozinke) čuvaju se u sessionStorage
  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ email, birthDate, promotions }));
  }, [email, birthDate, promotions]);

  function validate() {
    const newErrors = {};

    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Enter a valid email.";

    if (!password) newErrors.password = "Password is required.";
    else if (!PASSWORD_RULE.test(password))
      newErrors.password =
        "Use 8-25 characters with at least 1 number, 1 uppercase and 1 lowercase letter.";

    if (!birthDate) newErrors.birthDate = "Date of birth is required.";
    else if (new Date(birthDate) > new Date())
      newErrors.birthDate = "Date of birth can't be in the future.";

    if (!terms) newErrors.terms = "You must accept the Terms and Conditions.";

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
      const newUser = await registerUser({ email: email.trim(), password });
      console.log("Registered:", newUser);
      sessionStorage.removeItem(DRAFT_KEY);
      navigate("/login", { state: { registered: true, email: email.trim() } });
    } catch (err) {
      console.error(err);
      setServerError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Register" }]} />
      <h1 className="page-title">Create an Account</h1>

      <form className="form-box" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span>
            Email <span className="required">*</span>
          </span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <label className="field">
          <span>
            Create a password <span className="required">*</span>
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password ? (
            <span className="field-error">{errors.password}</span>
          ) : (
            <span className="field-hint">
              8-25 characters only 1 number 1 uppercase 1 lowercase
            </span>
          )}
        </label>

        <label className="field">
          <span>
            Date of birth <span className="required">*</span>
          </span>
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          {errors.birthDate && <span className="field-error">{errors.birthDate}</span>}
        </label>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={promotions}
            onChange={(e) => setPromotions(e.target.checked)}
          />
          <span>I would like to receive personalized promotions</span>
        </label>

        <label className="checkbox">
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <span>
            I agree and accept the <Link to="/aboutUs">Terms and Conditions</Link>
          </span>
        </label>
        {errors.terms && <span className="field-error">{errors.terms}</span>}

        {serverError && <p className="form-error">{serverError}</p>}

        <button type="submit" className="btn btn-dark btn-block btn-large" disabled={loading}>
          {loading ? "CREATING ACCOUNT..." : "CREATE AN ACCOUNT"}
        </button>
        <Link to="/login" className="btn btn-outline btn-block btn-large">
          BACK TO LOGIN
        </Link>
      </form>
    </div>
  );
}

export default Register;
