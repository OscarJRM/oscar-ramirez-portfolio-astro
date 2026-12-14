import type { Experience } from "../../features/experience/types/experience.interface";

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "juvo-systems",
    position: "Full-Stack Developer",
    employment_type: "Full-time",
    company: "Juvo Systems",
    location: "Miami, FL (Remote)",
    start_date: "2025-12-01",
    end_date: null,
    description:
      "Full-stack development of enterprise applications across frontend (Angular, Ionic) and event-driven backend microservices with NestJS and Apache Kafka.",
    skills: ["Angular", "Ionic", "NestJS", "Apache Kafka", "PostgreSQL", "TypeScript"],
    details: {
      overview:
        "Juvo Systems builds enterprise software platforms powered by scalable backend services and cross-platform web and mobile applications.",
      role:
        "As a Full-Stack Developer, I build and maintain frontend modules in Angular and Ionic alongside backend APIs and microservices in NestJS. I work on event-driven communication with Apache Kafka, asynchronous event processing, ticket resolution, and continuous delivery within an agile engineering team.",
      skills_acquired: [
        "Event-Driven Architecture",
        "Apache Kafka",
        "NestJS Microservices",
        "Angular & Ionic",
        "Agile Delivery"
      ],
      impact:
        "Delivered new product features, bug fixes, and event-driven service integrations across production enterprise systems."
    }
  },
  {
    id: "eeasa",
    position: "Web Developer",
    employment_type: "Full-time",
    company: "Empresa Eléctrica Ambato (EEASA)",
    location: "Ambato, Ecuador",
    start_date: "2025-01-01",
    end_date: "2025-07-01",
    description:
      "Developed an end-to-end internship management platform and an internal real-time project tracking tool using Angular, Spring Boot, and WebSockets.",
    skills: ["Angular", "Spring Boot", "Java", "WebSockets", "PostgreSQL"],
    details: {
      overview:
        "Empresa Eléctrica Ambato (EEASA) is the regional electric utility serving Ambato and Tungurahua, relying on internal software systems to manage operations and administrative workflows.",
      role:
        "I designed and implemented a responsive internship management system covering attendance, daily activity tracking, agreements, and payment calculations with an Angular frontend and Spring Boot backend. I also collaborated on an internal Trello-style project management application with real-time task synchronization via WebSockets.",
      skills_acquired: [
        "Spring Boot REST APIs",
        "Angular Enterprise UI",
        "Real-time WebSockets",
        "Data Integrity & Validation",
        "Team Collaboration"
      ],
      impact:
        "Streamlined internal tracking and payment calculation workflows for interns while supporting real-time task coordination across teams."
    }
  },
  {
    id: "casa-de-la-cultura",
    position: "Web Developer",
    employment_type: "Contract",
    company: "Casa de la Cultura Núcleo de Tungurahua",
    location: "Ambato, Ecuador",
    start_date: "2024-01-01",
    end_date: "2024-12-01",
    description:
      "Built a web platform with Next.js for managing cultural spaces, workshop registrations, real-time bookings, attendance control, and reporting.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    details: {
      overview:
        "Casa de la Cultura Núcleo de Tungurahua coordinates public cultural venues, workshops, and community events across the province.",
      role:
        "I designed and developed a responsive web system using Next.js to digitize space reservations, workshop enrollments, attendance tracking, and operational reporting.",
      skills_acquired: [
        "Next.js Full-Stack",
        "Responsive UI Design",
        "Booking & Enrollment Workflows",
        "Reporting Modules"
      ],
      impact:
        "Replaced manual scheduling and registration processes with a centralized, real-time web platform."
    }
  }
];
