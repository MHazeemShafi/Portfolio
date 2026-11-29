// Centralized certificate dataset — single source of truth
// Add a new certificate here and it appears everywhere automatically.
// Images live in /public/certificates/

export const certificates = [
  {
    id: "embedthon",
    title: "Embed Thon — Agentic AI Hackathon",
    institution: "P.A. College of Engineering",
    issuer: "Embed Club & Dept. of CSE, PACE",
    category: "Hackathon",
    month: "November 2026",
    year: "2026",
    // Filename will be detected when the user drops the image into /public/certificates/
    // Update 'image' below to the actual filename after adding it.
    // Expected filename: embedthon.jpeg (or .jpg / .png)
    image: "certificates/embedthon.jpeg",
    details: "Agentic AI Hackathon · November 2026 · Project: AirMesh",
    credentialId: null,
    verifyUrl: null,
  },
  {
    id: "nptel",
    title: "Computer Architecture",
    institution: "NPTEL",
    issuer: "NPTEL",
    category: "Course Certificate",
    month: null,
    year: "2026",
    image: "certificates/nptel.jpeg",
    details: null,
    credentialId: null,
    verifyUrl: null,
  },
  {
    id: "founders",
    title: "The Founder's Arena",
    institution: "P.A. College of Engineering, Mangalore",
    issuer: "PACE",
    category: "Participation",
    month: "November 2026",
    year: "2026",
    image: "certificates/founders.jpeg",
    details: "Two-day Hackathon and Startup Pitch Competition · 17–18 November 2026",
    credentialId: null,
    verifyUrl: null,
  },
  {
    id: "autonomous",
    title: "Autonomous Mobile Robotics Workshop",
    institution: "P.A. College of Engineering",
    issuer: "PACE — IEEE Week",
    category: "Workshop",
    month: "November 2026",
    year: "2026",
    image: "certificates/autonomous.jpeg",
    details: "IEEE Week · November 2026",
    credentialId: null,
    verifyUrl: null,
  },
  {
    id: "codeitsecureit",
    title: "Code It. Secure It.",
    institution: "P.A. College of Engineering",
    issuer: "PACE",
    category: "Workshop",
    month: "September 2026",
    year: "2026",
    image: "certificates/codeitsecureit.jpeg",
    details: "Session on Development & Cyber Awareness · Two-day workshop · September 2026",
    credentialId: null,
    verifyUrl: null,
  },
];
