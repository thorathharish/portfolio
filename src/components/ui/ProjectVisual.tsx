"use client";

import TechBadge from "./TechBadge";
import type { Project } from "@/types";

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
}

/**
 * Cover panel for a project. There are no screenshots in the repo, so this
 * renders a deliberate terminal card (path, category, stack) instead of a
 * broken image or an emoji placeholder.
 */
export default function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  return (
    <div
      className={`w-full rounded-xl overflow-hidden border bg-terminal flex flex-col ${
        compact ? "min-h-[9rem] mb-4" : "min-h-[13rem] mb-8"
      }`}
      style={{ borderColor: "var(--glass-border)" }}
    >
      <div
        className="flex items-center gap-1.5 px-3 py-2 border-b shrink-0"
        style={{ borderColor: "var(--glass-border)" }}
      >
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]/80" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]/80" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]/80" />
        <span className="ml-2 font-mono text-[10px] sm:text-xs text-text-muted truncate">
          ~/projects/{project.slug}
        </span>
      </div>

      <div
        className={`flex-1 min-h-0 px-3 sm:px-5 ${
          compact ? "py-3" : "py-4 sm:py-5"
        } font-mono flex flex-col gap-2`}
      >
        <div className="min-w-0">
          <div className="text-[10px] sm:text-xs text-text-muted">$ cat category.txt</div>
          <div className="text-xs sm:text-sm text-neon-cyan truncate">{project.category}</div>
        </div>

        <div className="min-w-0">
          <div className="text-[10px] sm:text-xs text-text-muted">$ ls stack/</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, compact ? 4 : 6).map((tech) => (
              <TechBadge
                key={tech}
                name={tech}
                className="px-2 py-0.5 text-[10px] sm:text-xs"
              />
            ))}
          </div>
        </div>

        {!compact && (
          <div className="hidden sm:block min-w-0">
            <div className="text-xs text-text-muted">$ git log -1 --pretty=%s</div>
            <div className="text-xs text-neon-green/80 truncate">{project.tagline}</div>
          </div>
        )}
      </div>
    </div>
  );
}
