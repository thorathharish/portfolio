import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Freelance Frontend Engineer",
    company: "US startup (client unnamed by agreement)",
    location: "Remote",
    startDate: "Dec 2026",
    endDate: "Present",
    current: true,
    description:
      "Frontend contract on the vendor storefront system for an early-stage US startup: the pages vendors get after onboarding, built from templates and published from a status-change pipeline.",
    highlights: [
      "Building reusable storefront page templates and the renderer that produces a static page per vendor from a category-specific layout",
      "Working on the vendor-facing settings that pause, take down or re-slug a storefront, and on the publish job that rebuilds pages when a vendor's status changes",
      "Shaping the per-vendor asset layout on object storage behind a CDN, with versioned snapshots so a page can be rolled back",
    ],
    technologies: ["Next.js", "React", "TypeScript", "FastAPI", "CDN"],
    color: "#8b5cf6",
  },
  {
    id: "exp-2",
    title: "Freelance Software Engineer",
    company: "US AI platform (client unnamed by agreement)",
    location: "Remote",
    startDate: "May 2026",
    endDate: "Nov 2026",
    current: false,
    description:
      "Six-month contract on an AI app-builder platform, where a plain-language spec turns into a full-stack app. I owned deployment and part of the product code.",
    highlights: [
      "Owned deployment and infrastructure: Kubernetes workloads on GKE, container images, and the release process from staging to production",
      "Contributed product code across the platform's admin, tenant and hosting services",
      "Worked alongside the founding team through the run-up to public launch",
    ],
    technologies: ["Kubernetes", "GKE", "Docker", "GCP", "PostgreSQL", "TypeScript"],
    color: "#f59e0b",
  },
  {
    id: "exp-3",
    title: "Junior Developer",
    company: "DigiBull AI",
    companyUrl: "https://digibull.ai",
    location: "Mysore, Karnataka, India",
    startDate: "Aug 2025",
    endDate: "Present",
    current: true,
    description:
      "Building backend systems and contributing to production deployments for industrial AI applications.",
    highlights: [
      "Developed backend systems using Python, Golang, and FastAPI for real-world projects and shop-floor applications",
      "Designed RESTful APIs and database schemas for QR-based cable tracking and contributed to production deployment of AOI and CAT systems",
      "Performed manual testing for ETQ and built a validation framework to automate and improve testing efficiency",
    ],
    technologies: ["Python", "Golang", "FastAPI", "REST APIs", "PostgreSQL", "Testing"],
    color: "#00ff88",
  },
  {
    id: "exp-4",
    title: "Machine Learning Intern",
    company: "Contriver",
    location: "Mysore, Karnataka, India",
    startDate: "Jul 2024",
    endDate: "Jan 2025",
    current: false,
    description:
      "Built a strong foundation in Python and ML frameworks through hands-on development on real-world healthcare AI projects.",
    highlights: [
      "Built a strong foundation in Python and machine learning frameworks through hands-on development tasks",
      'Worked on a real-world project "Heart Attack Risk Prediction using Retinal Eye Images", applying end-to-end ML workflows',
      "Developed an understanding of real-world project lifecycles, from problem definition to model validation",
    ],
    technologies: ["Python", "Machine Learning", "Deep Learning", "OpenCV", "Scikit-learn"],
    color: "#00d4ff",
  },
];
