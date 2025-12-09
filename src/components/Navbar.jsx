import React from "react";

const Navbar = () => {
  const links = ["home", "about", "projects", "skills", "contact"];

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">G3</h1>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link}`}
              className="hover:text-blue-400 cursor-pointer capitalize"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
