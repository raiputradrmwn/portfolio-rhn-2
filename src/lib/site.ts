// Alamat situs untuk SEO, sitemap, dan pratinjau tautan. Bisa ditimpa lewat NEXT_PUBLIC_SITE_URL.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.raidrmwn.my.id";

export const site = {
  name: "Raihan Putra Darmawan",
  shortName: "rd.",
  role: "Software Engineer, moving into DevOps & Cloud",
  tagline:
    "I've built frontends in Next.js and backends in Go. These days I support production apps on Kubernetes.",
  location: "Tangerang, Indonesia",
  email: "raihanrrdarmawan@gmail.com",
  linkedin: "https://www.linkedin.com/in/raihanputrad/",
  github: "https://github.com/raiputradrmwn",
  cv: "/cv/Raihan-Putra-Darmawan-CV.pdf",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const education = [
  {
    school: "Telkom University",
    degree: "Master's Degree in Electrical Engineering",
    period: "2025 - Present",
    detail: "GPA 4.00 / 4.00 · Machine Learning, Deep Learning, Reinforcement Learning",
  },
  {
    school: "Telkom University",
    degree: "Bachelor of Telecommunication Engineering",
    period: "2021 - 2025",
    detail: "GPA 3.69 / 4.00 · Algorithms & Programming (C), Python, OOP (Java)",
  },
];

export const certifications = [
  {
    name: "Bangkit Academy 2024 · Mobile Development",
    issuer: "Google, GoTo, Traveloka",
    period: "Feb 2024 - Jul 2024",
  },
];

export const awards = [
  {
    name: "Best Paper Award · ICAST 2026",
    issuer: "International Conference on Applied Science and Technology (IEEE Indonesia Section / ISAS), Surabaya",
    period: "Oct 2026",
    detail: "Awarded Best Paper as first author.",
  },
  {
    name: "Best Paper Award · IES 2026",
    issuer: "28th International Electronics Symposium (IEEE Indonesia Section / PENS), Yogyakarta",
    period: "Aug 2026",
    detail: "Best Paper in the Knowledge Base and Engineering track as first author.",
  },
];

export const organizations = [
  {
    name: "Himpunan Mahasiswa Teknik Telekomunikasi",
    role: "Junior Staff of Human Resource Development",
    period: "Mar 2023 - Apr 2023",
    detail: "Ran literacy and knowledge-sharing programs for Telecommunication Engineering students.",
  },
];
