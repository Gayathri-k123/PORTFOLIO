import React from "react";

import turfImg from "../assets/turf.jpg";
import diseaseImg from "../assets/disease.jpg";
import visualAttentionImg from "../assets/visual.jpg";

const projects = [
  {
    name: "Real-Time Visual Attention & Engagement Analysis",
    description:
      "A real-time computer vision and machine learning system that analyzes visual attention and engagement through webcam input.",
    technologies: [
      "Python",
      "Flask",
      "MediaPipe",
      "Scikit-learn",
      "Random Forest",
    ],
    github: "https://github.com/Gayathri-k123/Visual-attention",
    image: visualAttentionImg,
  },

  {
    name: "HealthMate AI",
    description:
      "A Flutter-based healthcare application that uses machine learning to provide disease prediction and medicine-related guidance.",
    technologies: [
      "Flutter",
      "Python",
      "Machine Learning",
      "Random Forest",
    ],
    github:
      "https://github.com/Gayathri-k123/HEALTH-MATE",
    image: diseaseImg,
  },

  {
    name: "Turf Booking System",
    description:
      "A web application that allows users to manage and book sports turf facilities through an online platform.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github:
      "https://github.com/Gayathri-k123/TURF-BOOKING-PROJECT",
    image: turfImg,
  },
];

const Projects = () => {
  return (
    <section
      className="py-20 px-4 bg-gray-50 text-gray-800"
      id="projects"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            MY WORK
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A selection of projects where I applied Python, machine learning,
            computer vision, and web development to build practical applications.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden border border-gray-200
              shadow-sm hover:shadow-xl transition duration-300
              hover:-translate-y-1"
            >

              {/* Project image */}
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-52 object-cover"
              />

              {/* Project content */}
              <div className="p-6">

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.name}
                </h3>

                <p className="text-gray-600 text-sm leading-6 mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-medium
                      bg-blue-50 text-blue-700 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2
                  bg-gray-900 text-white rounded-lg
                  text-sm font-semibold
                  hover:bg-blue-600 transition"
                >
                  View Code →
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;