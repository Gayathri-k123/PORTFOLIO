import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-white text-gray-800"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            ABOUT ME
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Turning Ideas Into Practical Solutions
          </h2>
        </div>

        {/* About Content */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-600 leading-8">
            I’m an MCA graduate with hands-on experience in{" "}
            <span className="font-semibold text-gray-800">
              Python, SQL, machine learning, computer vision, and web development.
            </span>{" "}
            I enjoy building practical applications that combine data,
            artificial intelligence, and software development to solve
            real-world problems.
          </p>

          <p className="text-lg text-gray-600 leading-8 mt-5">
            My academic projects include real-time visual attention analysis,
            machine-learning-based prediction, and web application development.
            I’m continuously improving my technical and problem-solving skills
            while looking for opportunities to start my career in{" "}
            <span className="font-semibold text-blue-600">
              Data Science, AI/ML, or Python development.
            </span>
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {/* Card 1 */}
          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center hover:shadow-lg transition duration-300">
            <div className="text-3xl mb-3">🎓</div>

            <h3 className="font-bold text-xl text-gray-900 mb-2">
              Education
            </h3>

            <p className="text-gray-600">
              MCA Graduate
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center hover:shadow-lg transition duration-300">
            <div className="text-3xl mb-3">💻</div>

            <h3 className="font-bold text-xl text-gray-900 mb-2">
              Focus Area
            </h3>

            <p className="text-gray-600">
              Data Science & AI
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center hover:shadow-lg transition duration-300">
            <div className="text-3xl mb-3">🚀</div>

            <h3 className="font-bold text-xl text-gray-900 mb-2">
              Career Goal
            </h3>

            <p className="text-gray-600">
              Entry-Level IT Opportunities
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;