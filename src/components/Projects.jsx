import React from "react";
import turfImg from "../assets/turf.jpg";
import diseaseImg from "../assets/disease.jpg";

const projects = [
  {
    name: "Turf Booking System Web Application",
    description:
      "A web-based turf booking platform developed using Python, HTML and CSS.",
    github: "https://github.com/Gayathri-k123/TURF-BOOKING-PROJECT",
    image: turfImg,
  },
  {
    name: "Disease Prediction and Medicine Recommendation",
    description:
      "A Flutter-based mobile application that predicts diseases and recommends medicines.",
    github: "https://github.com/Gayathri-k123/Disease-Prediction-Medicine-Recommendation",
    image: diseaseImg,
  },
];

const Projects = () => {
  return (
    <section className="py-16 px-4 bg-white text-gray-800" id="projects">
      <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border rounded shadow hover:shadow-lg transition bg-gray-50"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-52 object-cover rounded mb-4 shadow-md"
            />

            <h3 className="text-xl font-bold mb-2">{project.name}</h3>
            <p className="mb-4">{project.description}</p>

            {/* GitHub link */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              GitHub Code
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
