import React from "react";

const Contact = () => {
  return (
    <div
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center bg-gray-800 text-white px-6"
    >
      <h2 className="text-4xl font-bold mb-10 border-b-4 border-blue-500 pb-2">
        Contact
      </h2>

      <div className="space-y-6 text-center">
        <p>
          <span className="font-semibold">GitHub:</span>{" "}
          <a
            href="https://github.com/Gayathri-k123"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-100 underline hover:text-blue-400"
          >
            Gayathri-k123
          </a>
        </p>

        <p>
          <span className="font-semibold">LinkedIn:</span>{" "}
          <a
            href="https://www.linkedin.com/in/gayathri-k-62427a2b3/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-100 underline hover:text-blue-400"
          >
            gayathri-k
          </a>
        </p>

        <p>
          <span className="font-semibold">Email:</span>{" "}
          <a
            href="mailto:gayathri39497@gmail.com"
            className="text-gray-100 underline hover:text-blue-400"
          >
            gayathri39497@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default Contact;
