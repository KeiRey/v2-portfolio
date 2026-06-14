import { differenceInDays } from "date-fns";

export type Article = {
  title: string;
  description: string;
  longDescription: string;
  link: string;
  image: string;
  slug: string;
  createdAt: string;
  techStack: string[];
};

export const isArticleNew = (createdAt: string): boolean => {
  const articleDate = new Date(createdAt);
  const today = new Date();
  const daysDiff = differenceInDays(today, articleDate);
  return daysDiff <= 30;
};

export const articles: Article[] = [
  {
    title: "Personal Website V1",
    description: "A personal website built for my portfolio, blog and shares my journey.",
    longDescription: "This personal website showcases my portfolio, blog posts, and developer journey. Built with modern web technologies including Next.js 14, React Three Fiber for 3D graphics, and a beautiful UI with Tailwind CSS and Mantine components.",
    link: "https://keimalcase.my.id",
    image: '/image/preview-web.webp',
    slug: "personal-website",
    createdAt: "2024-06-15",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"]
  },
  {
    title: "CV Maker",
    description: "This application helps you create CV with ease. Professional templates and easy to use interface.",
    longDescription: "CV Maker is a web application that helps users create professional resumes with ease. Features include multiple professional templates, real-time preview, and easy customization options for personal information, education, work experience, and skills.",
    link: "https://cv-maker.keimalcase.my.id/",
    image: '/image/preview-cv.webp',
    slug: "cv-maker",
    createdAt: "2026-05-25",
    techStack: ["Next.js", "TypeScript", "TailwindCSS"]
  },
  {
    title: "Roast CV & GitHub",
    description: "Get AI-powered feedback on your CV and GitHub profile to improve your professional presence.",
    longDescription: "Roast CV & GitHub is a web application that analyzes resumes and GitHub profiles to provide constructive feedback and improvement suggestions. The platform evaluates CV structure, readability, ATS compatibility, and content quality, while also reviewing GitHub profiles, repositories, documentation, project organization, and developer branding. It helps students, job seekers, and developers present themselves more professionally and increase their chances of standing out to recruiters.",
    link: "https://roast.keimalcase.my.id/",
    image: "/image/preview-roast.webp",
    slug: "roast-cv-github",
    createdAt: "2026-06-03",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Groq AI", "GitHub API"]
  },
  //   {
  //     title: "Thalita Personal Website",
  //     description: "A personal website built with neo-brutalism theme",
  //     longDescription: "This personal website showcases thalita's portfolio. Built with modern web technologies including Next.js, and a neo-brutalism theme UI with Tailwind CSS.",
  //     link: "https://thalitamutiara.my.id/",
  //     image: '/image/preview-thalita.webp',
  //     slug: "thalita-personal-website",
  //     createdAt: "2026-05-28",
  //     techStack: ["Next.js", "TypeScript", "TailwindCSS"]
  //   },
  {
    title: "Instagram Find Not Follback",
    description: "This application helps you find Instagram accounts that are not following you back.",
    longDescription: "A handy tool to find Instagram users who don't follow you back. Built with a clean interface that displays your followers and following lists, highlighting accounts that don't follow you back so you can manage your Instagram relationships easily.",
    link: "https://instagram-follow-back.vercel.app/",
    image: '/image/preview-ig.webp',
    slug: "instagram-find-not-follback",
    createdAt: "2025-04-10",
    techStack: ["React.js", "JavaScript", "TailwindCSS"]
  },
  {
    title: "News Website",
    description: "A website for news built with NextJS and TailwindCSS. Inclue Create, Read, Update and Delete (CRUD) function.",
    longDescription: "A full-featured news website with complete CRUD functionality. Features include article creation, editing, deletion, categorization, search functionality, and a responsive design that works great on all devices.",
    link: "https://keimalcase-crud.vercel.app/",
    image: '/image/preview-news.webp',
    slug: "news-website",
    createdAt: "2025-01-15",
    techStack: ["Next.js", "TypeScript", "TailwindCSS"]
  },
];

export const getArticleBySlug = (slug: string): Article | undefined => {
  return articles.find((article) => article.slug === slug);
};