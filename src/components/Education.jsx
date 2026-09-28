import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 px-6 bg-white text-gray-800"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            EDUCATION
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            My Academic Journey
          </h2>
        </div>

        {/* Education Cards */}
        <div className="space-y-6">

          {/* MCA */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6
            hover:shadow-lg transition duration-300">

            <div className="flex flex-col md:flex-row md:justify-between
              md:items-center gap-3">

              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Master of Computer Applications (MCA)
                </h3>

                <p className="text-blue-600 font-semibold mt-2">
                  APJ Abdul Kalam Technological University
                </p>

                <p className="text-gray-600 mt-1">
                  Rajiv Gandhi Institute of Technology, Kottayam
                </p>
              </div>

              <span className="text-gray-500 font-medium">
                2024 – 2026
              </span>

            </div>
          </div>

          {/* BSc */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6
            hover:shadow-lg transition duration-300">

            <div className="flex flex-col md:flex-row md:justify-between
              md:items-center gap-3">

              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  B.Sc. Computer Science
                </h3>
                <p className="text-blue-600 font-semibold mt-2">
                  Calicut University
                </p>

                <p className="text-gray-600 mt-1">
                  MAMO College, Kozhikode
                </p>
              </div>

              <span className="text-gray-500 font-medium">
                2021 – 2024
              </span>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;