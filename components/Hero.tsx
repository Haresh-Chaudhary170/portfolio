import ParticlesBackground from "./ParticlesBackground";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-12 px-6 pt-32 
                 bg-white text-black dark:bg-gray-900 dark:text-white"
    >
      <div className="absolute inset-0 z-0">
        <ParticlesBackground />
      </div>
      {/* LEFT TEXT */}
      <div className="flex-1 text-center md:text-left md:pl-16 lg:pl-24 z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm{" "}
          <span className="bg-linear-to-r from-indigo-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            Haresh
          </span>
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-lg">
          Full-Stack Next.js & Node.js Developer with 3+ years of experience
          building scalable appointment systems, e-commerce apps, and
          enterprise-grade platforms.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex mt-6 justify-center md:justify-start space-x-4">
          <a
            href="https://github.com/Haresh-Chaudhary170"
            className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition"
            aria-label="GitHub"
            target="_blank"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.528 2.341 1.087 2.91.831.092-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.645 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.026 2.748-1.026.546 1.375.202 2.392.1 2.645.64.699 1.028 1.592 1.028 2.683 0 3.842-2.337 4.687-4.566 4.936.359.31.678.923.678 1.861 0 1.343-.012 2.426-.012 2.756 0 .268.18.58.688.482A10.013 10.013 0 0022 12c0-5.523-4.477-10-10-10z"
                clipRule="evenodd"
              />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/haresh-chaudhary-3863461b3/"
            className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition"
            aria-label="LinkedIn"
            target="_blank"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.065-1.868-3.065-1.868 0-2.154 1.459-2.154 2.967v5.702h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.562 2.841-1.562 3.039 0 3.6 2.001 3.6 4.601v5.594z" />
            </svg>
          </a>
        </div>

        <div className="flex gap-4 mt-8 justify-center md:justify-start">
          <a
            href="/haresh-resume.pdf"
            download
            className="px-6 py-3 rounded-full transition 
                       bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Download Resume
          </a>

          <a
            href="#projects"
            className="px-6 py-3 rounded-full transition
                       bg-gray-200 text-black hover:bg-gray-300
                       dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            View Projects
          </a>
        </div>
      </div>
      {/* RIGHT PHOTO */}
      <div className="flex-1 flex justify-center z-10">
        <img
          src="/haresh.jpeg"
          alt="Haresh Profile"
          className="w-80 h-80 md:w-[380px] md:h-[380px] rounded-full object-cover 
                     shadow-2xl border-4 border-indigo-500"
        />
      </div>
    </section>
  );
}
