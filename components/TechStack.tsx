import skills from "@/data/skills.json";

import {
  FaReact,
  FaNodeJs
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiMysql,
  SiTypescript,
  SiPhp,
  SiLaravel
} from "react-icons/si";

const iconMap: any = {
  SiNextdotjs: <SiNextdotjs size={40} />,
  FaReact: <FaReact size={40} />,
  FaNodeJs: <FaNodeJs size={40} />,
  SiTailwindcss: <SiTailwindcss size={40} />,
  SiMongodb: <SiMongodb size={40} />,
  SiExpress: <SiExpress size={40} />,
  SiPrisma: <SiPrisma size={40} />,
  SiPostgresql: <SiPostgresql size={40} />,
  SiMysql: <SiMysql size={40} />,
  SiTypescript: <SiTypescript size={40} />,
  SiPhp: <SiPhp size={40} />,
  SiLaravel: <SiLaravel size={40} />
};

export default function TechStack() {
  return (
    <section
      id="tech"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-extrabold mb-6 text-gray-900 dark:text-white">
          My Tech Stack
        </h2>

        <p className="mb-12 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Here are the core technologies I use to build fast, scalable, and modern applications.
        </p>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center p-6 rounded-2xl 
                         bg-white dark:bg-gray-800 shadow-lg border border-gray-200/50 dark:border-gray-700/50
                         hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* ICON */}
              <div className="mb-3 text-indigo-500 dark:text-indigo-400">
                {iconMap[skill.icon]}
              </div>

              {/* NAME */}
              <span className="text-lg font-semibold text-gray-900 dark:text-gray-200">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
