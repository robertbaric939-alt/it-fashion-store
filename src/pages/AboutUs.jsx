import Team from "../components/Team.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

function AboutUs() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />

      <section className="about">
        <img className="about-photo" src="/images/about.jpg" alt="Our team at work" />

        <div className="about-text">
          <img className="about-watermark" src="/images/logo-big.png" alt="" aria-hidden="true" />
          <h1>So, who are we?</h1>
          <p>
            Since our founding in 2015, our mission has always been to bring quality and
            convenience to our customers. We believe in transparency, sustainability, and
            delivering value in every product we offer.
          </p>
          <p>
            Over the years, we’ve grown from a small local shop to a trusted e-commerce
            brand serving thousands of satisfied customers. Every product is carefully
            selected and tested to ensure it meets our high standards.
          </p>
          <p>
            Our team is passionate about innovation and constantly works on improving the
            shopping experience, offering new products, and listening to our community’s
            feedback.
          </p>
          <p>
            We are committed to giving back to the community and supporting local
            initiatives, because we believe a business should make a positive impact
            beyond its sales.
          </p>
          <a className="btn btn-dark btn-small about-btn" href="mailto:info@itfashionstore.com">
            Get in Touch
          </a>
        </div>
      </section>

      <Team />
    </div>
  );
}

export default AboutUs;
