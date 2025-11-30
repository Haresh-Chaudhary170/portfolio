"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type { Engine, IOptions, RecursivePartial } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

const options: RecursivePartial<IOptions> = useMemo(() => ({
  background: {
    color: "transparent",
  },
  fullScreen: {
    enable: false,
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: ["grab", "repulse"],
      },
      onClick: {
        enable: false,
      },
    },
    modes: {
      grab: {
        distance: 150,
        links: {
          opacity: 0.6,
        },
      },
      repulse: {
        distance: 80,
        duration: 0.4,
      },
    },
  },
  particles: {
    number: {
      value: 60,
      density: { enable: true, area: 800 },
    },
    color: {
      value: ["#a78bfa", "#c084fc", "#f472b6"],
    },
    links: {
      enable: true,
      distance: 140,
      color: "#c084fc",
      opacity: 0.4,
      width: 1.2,
    },
    move: {
      enable: true,
      speed: 1.2,
      outModes: {
        default: "bounce",
      },
    },
    shape: {
      type: "circle",
    },
    opacity: {
      value: 0.5,
    },
    size: {
      value: { min: 2, max: 4 },
    },
  },
  detectRetina: true,
}), []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="absolute inset-0 z-0"
    />
  );
}
