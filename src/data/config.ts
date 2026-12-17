const config = {
  title: "Karl-Theodor Pihl | Computer Engineering",
  description: {
    long: "Karl-Theodor Pihl’s portfolio of software projects and academic work in computer engineering, including interactive simulations of PID control and airflow.",
    short:
      "Karl-Theodor Pihl’s work in computer engineering, data analytics and simulation.",
  },
  keywords: [
    "Karl-Theodor Pihl",
    "teddypihl",
    "portfolio",
    "computer engineering",
    "Åbo Akademi",
    "computational data analytics",
    "web development",
    "React",
    "TypeScript",
    "Three.js",
    "Python",
    "FastAPI",
    "PID Lab",
    "Wind Tunnel",
    "FixVault",
  ],
  author: "Karl-Theodor Pihl",
  email: "teddypihl@outlook.com",
  site: "https://teddypihl.github.io",

  // for github stars button
  githubUsername: "teddypihl",
  githubRepo: "teddypihl.github.io",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://github.com/teddypihl",
    linkedin: "https://www.linkedin.com/in/karl-theodor-pihl-bb651a380/",
    instagram: "https://github.com/teddypihl",
    facebook: "https://github.com/teddypihl",
    github: "https://github.com/teddypihl",
  },
};
export { config };
