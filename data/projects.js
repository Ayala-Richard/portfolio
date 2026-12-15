// Project data lives here (not in JSX) so pages just map over it
const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "Multi-page portfolio built with Next.js and Tailwind CSS, with a validated contact form, project filter, dark/light theme and resume page.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    category: "Web",
    githubUrl: "https://github.com/Ayala-Richard/portfolio",
    liveUrl: "https://portfolio-ayala-richard.vercel.app",
  },
  {
    id: 2,
    title: "Airsoft Arsenal Hub",
    description:
      "Group project for CC101: a front-end online store for airsoft equipment with product cards, a team page, a contact form, a hamburger menu and a dark/light mode toggle.",
    techStack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    githubUrl: "https://github.com/Ayala-Richard/airsoft-arsenal-hub",
    liveUrl: "https://airsoft-arsenal-hub.vercel.app",
  },
  {
    id: 3,
    title: "Fitness Clothing & Accessories",
    description:
      "Front-end online store for fitness apparel with a product catalog, shopping cart, purchase history, account page and a membership sign-up form.",
    techStack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    githubUrl: "https://github.com/Ayala-Richard/fitness-clothing-accessories",
    liveUrl: "https://fitness-clothing-accessories.vercel.app",
  },
];

export default projects;