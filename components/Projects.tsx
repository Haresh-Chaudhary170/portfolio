"use client";

import { useState } from "react";
import { FiGithub, FiLink, FiX } from "react-icons/fi";
import ProjectSlider from "./ProjectSlider";
import projects from "@/data/projects.json";


export default function Projects() {
  const [activeProject, setActiveProject] = useState<any>(null);

  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-12 text-gray-900 dark:text-white">
          Projects Gallery
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition hover:scale-[1.04] hover:shadow-2xl cursor-pointer"
              onClick={() => setActiveProject(p)}
            >
              <div className="overflow-hidden">
                <img
                  src={typeof p.images[0] === "string" ? p.images[0] : p.images[0].src}
                  alt={p.title}
                  className="w-full h-48 object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {p.title}
                </h3>

                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
                  {p.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {p.tech.map((t) => (
                    <span
                      className="text-xs bg-indigo-500/80 dark:bg-indigo-600 text-white px-2 py-1 rounded-full"
                      key={t}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Gallery Button */}
                <button
                  className="mt-4 w-full py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProject(p);
                  }}
                >
                  View Gallery
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Slider Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center p-4 z-[1000] animate-fadeIn"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full p-6 shadow-xl animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Btn */}
            <button
              className="absolute right-4 top-4 text-gray-700 dark:text-gray-300 hover:text-red-500 text-2xl"
              onClick={() => setActiveProject(null)}
            >
              <FiX />
            </button>

            {/* Title */}
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
              {activeProject.title}
            </h3>

            {/* Description */}
            <p className="text-gray-700 dark:text-gray-300 text-center mb-6 max-w-xl mx-auto">
              {activeProject.longDescription}
            </p>

            {/* SLIDER */}
            <ProjectSlider images={activeProject.images} />

            <div className="text-center mt-5">
              <a
                href={activeProject.link}
                target="_blank"
                className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline text-sm cursor:pointer mx-2"
              >
                <FiLink />
                Live Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
