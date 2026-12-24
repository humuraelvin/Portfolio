"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaApple, FaGithub, FaGooglePlay } from "react-icons/fa6";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { SiVisualstudiocode } from "react-icons/si";
import ProjectCover from "./project-cover";

const ease = [0.22, 1, 0.36, 1];

/**
 * Project card: real preview screenshot (falls back to a generated cover),
 * status pill, role/year, tools and icon links (live, code, stores).
 */
function ProjectCard({ project, index, large = false }) {
  const [broken, setBroken] = useState(false);
  const live = project.live || project.demo || "";
  const primaryHref = live || project.playstore || project.appstore || project.code;

  const iconLinks = [
    project.code && { key: "code", label: "Source code on GitHub", icon: <FaGithub size={15} />, href: project.code },
    project.extension && { key: "ext", label: "Install from the VS Code Marketplace", icon: <SiVisualstudiocode size={14} />, href: project.extension },
    project.playstore && { key: "play", label: "Get it on Google Play", icon: <FaGooglePlay size={13} />, href: project.playstore },
    project.appstore && { key: "ios", label: "Download on the App Store", icon: <FaApple size={15} />, href: project.appstore },
  ].filter(Boolean);

  const status = live ? "Live" : project.playstore || project.appstore ? "In stores" : "Code only";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.7, delay: Math.min((index % 3) * 0.08, 0.3), ease }}
      className={`card-surface group flex h-full flex-col overflow-hidden ${large ? "md:col-span-2 lg:col-span-2 lg:flex-row" : ""}`}
    >
      {/* Preview */}
      <a
        href={primaryHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name}`}
        className={`relative block overflow-hidden border-b border-line bg-card ${
          large ? "aspect-[16/10] lg:aspect-auto lg:w-[55%] lg:min-h-[380px] lg:border-b-0 lg:border-r" : "aspect-[16/10]"
        }`}
      >
        {project.image && !broken ? (
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes={large ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            quality={82}
            onError={() => setBroken(true)}
            className={`object-cover ${large ? "object-left-top" : "object-top"} transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
          />
        ) : (
          <ProjectCover name={project.name} index={index + 1} className="absolute inset-0" />
        )}

        {/* Hover veil + CTA */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/0 to-bg/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-fg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {live ? "Open live site" : project.playstore || project.appstore ? "Open store listing" : "View source"}
          <FiArrowUpRight size={14} />
        </span>

        {/* Index + status */}
        <span className="absolute left-4 top-4 rounded-full border border-line bg-bg/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-muted backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/85 px-2.5 py-1 text-[11px] font-medium text-fg backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-fg animate-pulse" : "bg-muted"}`} />
          {status}
        </span>
      </a>

      {/* Body */}
      <div className={`flex flex-1 flex-col p-6 ${large ? "lg:p-9" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">{project.role}</p>
          {project.year && <span className="shrink-0 whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-muted">{project.year}</span>}
        </div>

        <h3 className={`mt-3 font-display font-semibold tracking-tight ${large ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl"}`}>
          {project.name}
        </h3>
        {project.tagline && <p className="mt-1 text-sm text-muted">{project.tagline}</p>}

        <p className={`mt-4 text-sm leading-relaxed text-fg/80 ${large ? "" : "line-clamp-3"}`}>{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.slice(0, large ? 8 : 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {!large && project.tools.length > 4 && <span className="chip">+{project.tools.length - 4}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {live ? (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live site`}
              className="btn btn-solid h-10 px-5 text-xs"
            >
              <FiExternalLink size={14} />
              Live site
            </a>
          ) : project.playstore || project.appstore ? (
            <a
              href={project.playstore || project.appstore}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} store listing`}
              className="btn btn-solid h-10 px-5 text-xs"
            >
              <FiExternalLink size={14} />
              Download
            </a>
          ) : (
            <span className="text-xs text-muted">Source available</span>
          )}

          <div className="flex items-center gap-2">
            {iconLinks.map((l) => (
              <a
                key={l.key}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name}: ${l.label}`}
                title={l.label}
                className="icon-btn h-10 w-10"
              >
                {l.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
