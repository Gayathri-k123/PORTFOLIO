import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-gray-800 text-white h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left px-4"
    >
      {/* Text */}
      <div className="md:w-1/2 mb-8 md:mb-0">
        <h1 className="text-5xl font-bold mb-4">Hi, I'm Gayathri</h1>
        <p className="text-xl mb-6">
          I’m a Full Stack Developer / MCA Student. I build responsive web and mobile apps.
        </p>
        {/* Button scrolling to Projects */}
        <a
          href="#projects"
          className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 transition inline-block"
        >
          View My Work
        </a>
      </div>

      {/* Photo */}
      <div className="md:w-1/2">
        <img
          src="/me.jpg"        
          alt="Gayathri"
          className="w-96 h-84 rounded-full object-cover mx-auto md:mx-0 shadow-lg"
        />
      </div>
    </section>
  );
};

export default Hero;
