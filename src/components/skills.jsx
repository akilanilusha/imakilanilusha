import { useEffect, useMemo, useRef, useState } from "react";
import reactIcon from "../assets/skills/react.svg";
import nextJsIcon from "../assets/skills/nextjs.svg";
import jsIcon from "../assets/skills/js.svg";
import tsIcon from "../assets/skills/ts.svg";
import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import tailwindIcon from "../assets/skills/tailwind.svg";
import bootstrapIcon from "../assets/skills/bootstrap.svg";

import springIcon from "../assets/skills/spring.svg";
import dotnetIcon from "../assets/skills/dotnet.svg";
import expressIcon from "../assets/skills/dotnet.svg";
import phpIcon from "../assets/skills/php.svg";

import mongoIcon from "../assets/skills/mongodb.svg";
import postgresIcon from "../assets/skills/postgresql.svg";
import mysqlIcon from "../assets/skills/mysql.svg";
import sqliteIcon from "../assets/skills/sqlite.svg";

import figmaIcon from "../assets/skills/figma.svg";
import illustratorIcon from "../assets/skills/ai.svg";
import photoshopIcon from "../assets/skills/ps.svg";
import canvaIcon from "../assets/skills/canva.svg";

import gitIcon from "../assets/skills/git.svg";
import dockerIcon from "../assets/skills/docker.svg";
import vscodeIcon from "../assets/skills/vscode.svg";
import intellijIcon from "../assets/skills/intellij.svg";
import netbeansIcon from "../assets/skills/netbeans.png";

import javaIcon from "../assets/skills/java.svg";
import pythonIcon from "../assets/skills/python.svg";
import csharpIcon from "../assets/skills/csharp.png";
import flutterIcon from "../assets/skills/flutter.svg";

export const skills = [
  // Frontend
  { name: "React", category: "Frontend", icon: reactIcon },
  { name: "Next.js", category: "Frontend", icon: nextJsIcon },
  { name: "HTML5", category: "Frontend", icon: htmlIcon },
  { name: "CSS3", category: "Frontend", icon: cssIcon },
  { name: "Tailwind CSS", category: "Frontend", icon: tailwindIcon },
  { name: "Bootstrap", category: "Frontend", icon: bootstrapIcon },

  // Languages
  { name: "JavaScript", category: "Languages", icon: jsIcon },
  { name: "TypeScript", category: "Languages", icon: tsIcon },
  { name: "Java", category: "Languages", icon: javaIcon },
  { name: "Python", category: "Languages", icon: pythonIcon },
  { name: "C#", category: "Languages", icon: csharpIcon },
  { name: "Dart", category: "Languages", icon: flutterIcon },

  // Backend
  { name: "Spring Boot", category: "Backend", icon: springIcon },
  { name: "ASP.NET", category: "Backend", icon: dotnetIcon },
  { name: "Express.js", category: "Backend", icon: expressIcon },
  { name: "PHP", category: "Backend", icon: phpIcon },

  // Databases
  { name: "MongoDB", category: "Backend", icon: mongoIcon },
  { name: "PostgreSQL", category: "Backend", icon: postgresIcon },
  { name: "MySQL", category: "Backend", icon: mysqlIcon },
  { name: "SQLite", category: "Backend", icon: sqliteIcon },

  // Design
  { name: "Figma", category: "Design", icon: figmaIcon },
  { name: "Adobe Illustrator", category: "Design", icon: illustratorIcon },
  { name: "Adobe Photoshop", category: "Design", icon: photoshopIcon },
  { name: "Canva", category: "Design", icon: canvaIcon },

  // Tools
  { name: "Git", category: "Tools", icon: gitIcon },
  { name: "Docker", category: "Tools", icon: dockerIcon },
  { name: "VS Code", category: "Tools", icon: vscodeIcon },
  { name: "IntelliJ IDEA", category: "Tools", icon: intellijIcon },
  { name: "NetBeans", category: "Tools", icon: netbeansIcon },
];

const categories = [
  "All Skills",
  "Frontend",
  "Backend",
  "Design",
  "Tools",
  "Languages",
];

const AUTO_SPEED = 0.12; // rad/s
const RING_SPEED = [1.5, 1, 0.65]; // inner rings orbit faster

// Spread the skills over 1-3 concentric orbits
function buildOrbits(list) {
  const n = list.length;
  const radii = n <= 6 ? [0.62] : n <= 14 ? [0.45, 0.84] : [0.36, 0.64, 0.9];
  const total = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.max(1, Math.round((n * r) / total)));
  counts[counts.length - 1] = Math.max(
    1,
    n - counts.slice(0, -1).reduce((a, b) => a + b, 0),
  );

  const items = [];
  let idx = 0;
  radii.forEach((radius, ring) => {
    for (let k = 0; k < counts[ring] && idx < n; k++, idx++) {
      items.push({
        skill: list[idx],
        ring,
        radius,
        angle: (2 * Math.PI * k) / counts[ring] + ring * 0.6,
      });
    }
  });
  return { items, radii };
}

function SkillsGalaxy({ list }) {
  const { items, radii } = useMemo(() => buildOrbits(list), [list]);
  const [hovered, setHovered] = useState(null);

  const areaRef = useRef(null);
  const nodeRefs = useRef([]);
  const sim = useRef({
    drag: 0,
    auto: 0,
    vel: 0,
    speed: 1,
    dragging: false,
    hover: false,
    lastAngle: 0,
    lastTime: 0,
  });

  // Animation loop: positions are written straight to the DOM (no re-render per frame)
  useEffect(() => {
    const s = sim.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!s.dragging) {
        s.drag += s.vel * dt;
        s.vel *= Math.exp(-dt * 2.2); // inertia
      }
      const target = s.hover || s.dragging || reduceMotion ? 0 : 1;
      s.speed += (target - s.speed) * Math.min(1, dt * 4);
      s.auto += AUTO_SPEED * s.speed * dt;

      items.forEach((it, i) => {
        const el = nodeRefs.current[i];
        if (!el) return;
        const a = it.angle + s.drag + s.auto * RING_SPEED[it.ring];
        el.style.left = `${50 + Math.cos(a) * it.radius * 50}%`;
        el.style.top = `${50 + Math.sin(a) * it.radius * 50}%`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [items, radii]);

  const pointerAngle = (e) => {
    const rect = areaRef.current.getBoundingClientRect();
    return Math.atan2(
      e.clientY - (rect.top + rect.height / 2),
      e.clientX - (rect.left + rect.width / 2),
    );
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = sim.current;
    areaRef.current.setPointerCapture(e.pointerId);
    s.dragging = true;
    s.vel = 0;
    s.lastAngle = pointerAngle(e);
    s.lastTime = performance.now();
  };

  const onPointerMove = (e) => {
    const s = sim.current;
    if (!s.dragging) return;
    const now = performance.now();
    const a = pointerAngle(e);
    let d = a - s.lastAngle;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    s.drag += d;
    const dt = Math.max((now - s.lastTime) / 1000, 0.001);
    s.vel = s.vel * 0.6 + (d / dt) * 0.4;
    s.lastAngle = a;
    s.lastTime = now;
  };

  const endDrag = () => {
    const s = sim.current;
    if (!s.dragging) return;
    s.dragging = false;
    // a pause before release means no fling
    if (performance.now() - s.lastTime > 80) s.vel = 0;
    s.vel = Math.max(-8, Math.min(8, s.vel));
  };

  const enter = (skill) => {
    sim.current.hover = true;
    setHovered(skill);
  };
  const leave = () => {
    sim.current.hover = false;
    setHovered(null);
  };

  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Rotatable galaxy */}
      <div
        ref={areaRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative mx-auto aspect-square w-full max-w-[760px] cursor-grab active:cursor-grabbing select-none touch-none"
      >
        {/* Orbit rings */}
        {radii.map((r) => (
          <div
            key={r}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-300 pointer-events-none"
            style={{ width: `${r * 100}%`, height: `${r * 100}%` }}
          />
        ))}

        {/* Core */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[22%] aspect-square rounded-full flex items-center justify-center text-center pointer-events-none bg-[radial-gradient(circle,#fdba74_0%,#f97316_45%,#c2410c_100%)] shadow-[0_0_50px_10px_rgba(249,115,22,0.35)]">
          <div className="px-1 leading-tight text-white">
            <p className="text-[10px] sm:text-sm font-semibold">
              {hovered ? hovered.name : "Tech Stack"}
            </p>
            <p className="text-[8px] sm:text-[11px] opacity-80">
              {hovered ? hovered.category : `${list.length} skills`}
            </p>
          </div>
        </div>

        {/* Skills */}
        {items.map((it, i) => (
          <div
            key={it.skill.name}
            ref={(el) => (nodeRefs.current[i] = el)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + Math.cos(it.angle) * it.radius * 50}%`,
              top: `${50 + Math.sin(it.angle) * it.radius * 50}%`,
            }}
          >
            <div
              onPointerEnter={(e) => e.pointerType === "mouse" && enter(it.skill)}
              onPointerLeave={leave}
              title={it.skill.name}
              className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white p-2 sm:p-2.5
                border border-gray-200 shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:scale-125"
            >
              <img
                src={it.skill.icon}
                alt={it.skill.name}
                draggable={false}
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>
          </div>
        ))}
      </div>

      <p className="relative mt-4 text-center text-xs text-gray-500">
        Drag in a circle to spin the galaxy · hover a skill to pause
      </p>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState("All Skills");

  const filteredSkills = useMemo(
    () =>
      active === "All Skills"
        ? skills
        : skills.filter((skill) => skill.category === active),
    [active],
  );

  return (
    <section id="skills" className="mt-32 px-6">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h2 className="text-4xl font-semibold text-black dark:text-white">Tech Stack</h2>
        <p className="mt-4 text-gray-600">
          A curated set of technologies and tools powering my development
          workflow.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
              ${
                active === cat
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <SkillsGalaxy list={filteredSkills} />
    </section>
  );
}
