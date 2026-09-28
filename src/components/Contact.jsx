
import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gray-900 text-white"
    >
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-blue-400 font-semibold mb-3">
          GET IN TOUCH
        </p>

        <h2 className="text-4xl font-bold mb-5">
          Let's Connect
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-8">
          I'm open to entry level opportunities in Data Science,
          AI/ML, and Python development. Feel free to reach out
          for job opportunities.
.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Email */}
          <a
            href="mailto:gayathri39497@gmail.com"
            className="bg-gray-800 border border-gray-700 p-8
            rounded-xl hover:border-blue-500 hover:-translate-y-1
            transition duration-300"
          >
            <div className="text-3xl mb-4">✉️</div>
            <h3 className="text-xl font-semibold mb-3">
              Email
            </h3>
            <p className="text-gray-400 text-sm break-all">
              gayathri39497@gmail.com
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Gayathri-k123"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 border border-gray-700 p-8
            rounded-xl hover:border-blue-500 hover:-translate-y-1
            transition duration-300"
          >
            <div className="text-3xl mb-4">💻</div>
            <h3 className="text-xl font-semibold mb-3">
              GitHub
            </h3>
            <p className="text-gray-400 text-sm">
              View My Repositories
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/gayathri-k-mca/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 border border-gray-700 p-8
            rounded-xl hover:border-blue-500 hover:-translate-y-1
            transition duration-300"
          >
            <div className="text-3xl mb-4">🔗</div>
            <h3 className="text-xl font-semibold mb-3">
              LinkedIn
            </h3>
            <p className="text-gray-400 text-sm">
              Connect With Me
            </p>
          </a>

        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <a
            href="mailto:gayathri39497@gmail.com"
            className="inline-block bg-blue-600 hover:bg-blue-700
            text-white px-8 py-3 rounded-lg font-semibold
            transition duration-300"
          >
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;