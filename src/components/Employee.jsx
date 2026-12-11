function Employee({ name, position, description, image, email }) {
  return (
    <div className="employee">
      <img className="employee-photo" src={image} alt={name} />
      <h3>{name}</h3>
      <p className="employee-position">{position}</p>
      <p className="employee-description">{description}</p>
      <a className="btn btn-dark btn-small" href={`mailto:${email}`}>
        Contact
      </a>
    </div>
  );
}

export default Employee;
