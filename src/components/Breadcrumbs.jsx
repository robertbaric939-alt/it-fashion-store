import { Fragment } from "react";
import { Link } from "react-router-dom";

// items: [{ label: "Home", to: "/" }, { label: "Cart" }]
function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <span className="breadcrumbs-sep">›</span>}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
