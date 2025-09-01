import React from 'react';

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-50 text-center px-4">
      <h2 className="text-4xl md:text-6xl font-bold text-indigo-600 mb-4">
        Hi, I'm Gabriela
      </h2>
      <p className="text-lg md:text-2xl text-gray-700 mb-6">
        Front-End Developer | React + Tailwind Enthusiast
      </p>
      <a
        href="#projects"
        className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-500 transition"
      >
        View Projects
      </a>
    </section>
  );
}
