export interface WorkExperienceItem {
  title: string;
  badge: string;
  description: string[];
}

export const workExperienceData: WorkExperienceItem[] = [
  {
    title: "Frontend Engineer — Falcon Pictures",
    badge: "Jul 2024 - Present",
    description: [
    "Developed and maintained Smart TV applications for KlikFilm across multiple platforms, delivering seamless video streaming experiences, intuitive navigation, and optimized performance for large-screen environments.",
    "Built and enhanced educational web platforms for Edufy, translating business requirements and UI/UX designs into responsive, accessible, and user-friendly learning experiences.",
    "Collaborated with backend, product, and design teams to integrate APIs, implement new features, and ensure application stability across web and TV platforms."
  ]
  },
  {
    title: "Frontend Engineer — PT. Adatama Teknologi",
    badge: "Sep 2023 - Jun 2024",
    description: [
    "Developed and maintained promotional websites for various cryptocurrency projects, delivering responsive, high-performance, and user-friendly web experiences that supported community growth and project visibility.",
    "Integrated blockchain and cryptocurrency-related functionalities into web applications, including wallet connectivity, token information display, transaction interactions, and real-time on-chain data integration.",
    "Managed the deployment and launch process of cryptocurrency tokens and supporting web platforms, ensuring seamless releases, reliable accessibility, and successful project go-live execution."
  ]
  },
  {
    title: "Frontend Engineer — PT. Sigma Cipta Caraka",
    badge: "Feb 2022 - Feb, 2024",
    description: [
      "Developed and maintained the IRIIS Dashboard, an internal web application utilized by Telkomsel, ensuring stable functionality, seamless user interactions, and delivering continuous feature enhancements that improved operational efficiency by 80%.",
      "Translated UI/UX designs from Figma into responsive, consistent, and production-ready interfaces, ensuring high quality implementation aligned with project requirements.",
      "Integrated backend APIs into the frontend with clean data handling, efficient state management, and optimized UI rendering."
    ]
  }
];
