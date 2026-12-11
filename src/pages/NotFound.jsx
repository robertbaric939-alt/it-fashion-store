import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container page">
      <h1 className="page-title">Page not found</h1>
      <Link to="/" className="btn btn-dark">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
