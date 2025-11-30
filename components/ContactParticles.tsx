"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type { Engine, IOptions, RecursivePartial } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ContactParticles() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options: RecursivePartial<IOptions> = useMemo(
    () => ({
      background: {
        color: "transparent",
      },

      fullScreen: {
        enable: false,
      },

      // 🌟 REAL PARALLAX EFFECT
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "parallax",
          },
        },
        modes: {
          parallax: {
            force: 50,     // strength of movement
            smooth: 20,    // smooth factor
          },
        },
      },

      particles: {
        number: {
          value: 60,
          density: {
            enable: true,
            area: 900,
          },
        },
        color: {
          value: ["#818cf8", "#a78bfa", "#c084fc"], // indigo → purple tones
        },
        shape: {
          type: "circle",
        },

        opacity: {
          value: 0.45,
        },
        size: {
          value: { min: 3, max: 7 },
        },

        move: {
          enable: true,
          speed: 0.8,
          direction: "none",

          // REQUIRED for parallax to look natural
          outModes: {
            default: "out",
          },
        },

        // slight blur glow
        blur: {
          value: 1.5,
        },

        // depth feeling through varied speed
        zIndex: {
          value: { min: 0, max: 2 },
        },
      },

      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  return (
    <Particles
      id="contactParticles"
      options={options}
      className="absolute inset-0 z-0"
    />
  );
}
