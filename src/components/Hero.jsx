import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-gray-900 text-white flex items-center px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left">

          <p className="text-blue-400 font-semibold text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Gayathri K
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            MCA Graduate | Data Science & AI
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-8 max-w-xl">
            I build practical applications using Python, machine learning,
            computer vision, SQL, and web technologies. I'm passionate about
            solving real-world problems through technology and data.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              View My Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-500 hover:border-blue-400 hover:text-blue-400 px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              Download Resume
            </a>

          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-8 justify-center md:justify-start">

            <a
              href="https://github.com/Gayathri-k123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/gayathri-k-mca/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              LinkedIn
            </a>

          </div>
        </div>

        {/* Photo Section */}
        <div className="md:w-1/2 flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-20"></div>

            <img
              src="/me.jpg"
              alt="Gayathri"
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-gray-700 shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;