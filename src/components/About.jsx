import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 px-4 bg-gray-100 text-gray-800"
    >
      <h2 className="text-3xl font-bold text-center mb-6">About Me</h2>

      {/* Main text */}
      <p className="max-w-3xl mx-auto text-center mb-8">
        I’m a motivated <span className="font-semibold">MCA student</span> with a strong analytical background, developing full-stack and mobile/web apps. I enjoy working on real-world projects, writing clean code, and learning new technologies. I’m open to collaborations, freelance, or full-time roles.
      </p>

      {/* Info cards */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
        {/* Experience */}
        <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold text-xl mb-2">Experience</h3>
          <p>Fresher</p>
        </div>

        {/* Location */}
        <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold text-xl mb-2">Location</h3>
          <p>Kerala, India</p>
        </div>

        {/* Open for */}
        <div className="p-6 bg-white rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold text-xl mb-2">Open for</h3>
          <p>Freelance · Full-time · Collaboration</p>
        </div>
      </div>
    </section>
  );
};

export default About;
