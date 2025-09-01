import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-8 flex justify-between items-center bg-white shadow-md fixed top-0 z-50">
      <h1 className="text-xl font-bold text-indigo-600">Gabriela Lins</h1>
      <ul className="flex gap-6">
        <li><a href="#projects" className="hover:text-indigo-500">Projects</a></li>
        <li><a href="#about" className="hover:text-indigo-500">About</a></li>
        <li><a href="#skills" className="hover:text-indigo-500">Skills</a></li>
        <li><a href="#contact" className="hover:text-indigo-500">Contact</a></li>
      </ul>
    </nav>
  );
}
