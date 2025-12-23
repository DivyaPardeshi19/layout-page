function App() {
  return (
    <div className="font-sans text-gray-800 scroll-smooth">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-emerald-700"><b>Sammunat</b></h1>
          <ul className="hidden md:flex space-x-6 text-gray-600 font-medium">
            <li><a href="#about" className="hover:text-emerald-700">About</a></li>
            <li><a href="#services" className="hover:text-emerald-700">Services</a></li>
            <li><a href="#why" className="hover:text-emerald-700">Why Us</a></li>
            <li><a href="#contact" className="hover:text-emerald-700">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-700 to-teal-600 text-white px-6 pt-20">
        <div className="text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Empowering Growth Through Technology & Strategy
          </h1>
          <p className="text-lg mb-8">
            Sammunat helps businesses scale with innovative digital solutions,
            strategic insights, and modern technology.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-emerald-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">About Sammunat</h2>
        <p className="text-center max-w-3xl mx-auto text-gray-600">
          Sammunat is a forward-thinking consulting and technology company focused
          on helping organizations grow sustainably. We combine strategy,
          innovation, and technology to deliver impactful solutions.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Technology Solutions",
              desc: "Scalable and modern web solutions tailored to business needs.",
            },
            {
              title: "Growth Strategy",
              desc: "Data-driven strategies that help businesses expand efficiently.",
            },
            {
              title: "Innovation & Consulting",
              desc: "Creative problem-solving to unlock new opportunities.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          Why Choose Sammunat?
        </h2>
        <ul className="max-w-xl mx-auto space-y-4 text-gray-600">
          <li>✔ Client-focused approach</li>
          <li>✔ Modern and scalable solutions</li>
          <li>✔ Experienced and innovative mindset</li>
          <li>✔ Reliable and transparent process</li>
        </ul>
      </section>

      {/* Contact / CTA */}
      <section
        id="contact"
        className="bg-emerald-700 text-white py-16 px-6 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Ready to grow your business with Sammunat?
        </h2>
        <p className="mb-6">Let’s build something impactful together.</p>
        <button className="bg-white text-emerald-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        © 2025 Sammunat. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
