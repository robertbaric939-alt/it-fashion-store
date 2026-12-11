import Employee from "./Employee.jsx";

const employees = [
  {
    id: 1,
    name: "Emily Johnson",
    position: "Chief Executive Officer (CEO)",
    description:
      "Emily leads our team with vision and a passion for innovation. With over 10 years of experience in the e-commerce industry, her mission is to ensure every customer has the best possible experience.",
    image: "/images/team/emily.jpg",
    email: "emily@itfashionstore.com",
  },
  {
    id: 2,
    name: "Sarah Smith",
    position: "Head of Product Development",
    description:
      "Sarah oversees product development and selection. Her expertise in market trends and product quality ensures that our offerings meet the highest standards.",
    image: "/images/team/sarah.jpg",
    email: "sarah@itfashionstore.com",
  },
  {
    id: 3,
    name: "Michael Smith",
    position: "Marketing & Community Manager",
    description:
      "Michael manages all marketing campaigns and community engagement. He ensures that every customer receives clear information and feels connected to our brand.",
    image: "/images/team/michael.jpg",
    email: "michael@itfashionstore.com",
  },
];

function Team() {
  return (
    <section className="team">
      <h2 className="section-heading">Meet the Team</h2>
      <div className="team-grid">
        {employees.map((employee) => (
          <Employee
            key={employee.id}
            name={employee.name}
            position={employee.position}
            description={employee.description}
            image={employee.image}
            email={employee.email}
          />
        ))}
      </div>
    </section>
  );
}

export default Team;
