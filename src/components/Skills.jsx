import React from "react";

const skills = ["React", "Node.js", "JavaScript", "MongoDB", "Tailwind CSS","JAVA","Python","Flutter"];

const Skills = () => {
  return (
    <section className="py-16 px-4 bg-gray-100 text-gray-800" id="skills">
      <h2 className="text-3xl font-bold text-center mb-6">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="bg-blue-500 text-white px-4 py-2 rounded">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
