import { BsInstagram, BsWhatsapp } from "react-icons/bs";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PiPhone } from "react-icons/pi";

import ContactParticles from "./ContactParticles";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 bg-gray-800 text-center text-white overflow-hidden"
    >
      {/* PARTICLES BACKGROUND */}
      <ContactParticles />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold mb-6">Contact Me</h2>
        <p className="text-gray-300 mb-8">
          Let's build something amazing together. Feel free to reach out!
        </p>

        <a
          href="mailto:thisisharesh@gmail.com"
          className="inline-block mb-8 px-8 py-3 bg-indigo-600 rounded-full font-semibold hover:bg-indigo-700 transition"
        >
          Email Me
        </a>

        <a href="tel:9860689987">
          <div className="mb-8 text-gray-300 hover:text-white transition">
            Call Me: +977 9860689987
          </div>
        </a>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-6 text-2xl">
          <div className="flex justify-center gap-6 text-2xl">
            <a
              href="https://github.com/Haresh-Chaudhary170"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/haresh-chaudhary-3863461b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-400 transition"
            >
              <FaLinkedin />
            </a>

            {/* whatsapp */}
            <a
              href="https://wa.me/9779860689987"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-400 transition"
            >
              <BsWhatsapp />
            </a>
            <a
              href="https://www.instagram.com/hareshchyase/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-400 transition"
            >
              <BsInstagram />
            </a>
          </div>        </div>

        <p className="mt-12 text-gray-500 text-sm">
          © {new Date().getFullYear()} Haresh Chaudhary. All rights reserved.
        </p>
      </div>
    </section>
  );
}
