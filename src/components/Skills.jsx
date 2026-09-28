import React from "react";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "JavaScript", "Java"],
  },
  {
    title: "Data & Machine Learning",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow",
      "Random Forest",
      "CNN",
    ],
  },
  {
    title: "Computer Vision",
    skills: ["MediaPipe", "OpenCV"],
  },
  {
    title: "Web Development",
    skills: ["Flask", "Django", "React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQLite"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gray-50 text-gray-800"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Skills & Technologies
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I have used across my academic projects
            and application development.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-200
              shadow-sm hover:shadow-lg transition duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-2 bg-blue-50 text-blue-700
                    rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;