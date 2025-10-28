import { useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

type Project = {
  title: string;
  description: string;
  techStack: string[];
  image: string;
};

const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = [
    {
      title: "NLO – Job Creation Index (JCI)",
      description:
        " The Job Creation Index (JCI) portal, developed for the National Labour organization, serves as a comprehensive platform for collecting, managing, and analyzing labor market data. It facilitates data submissions between users and administrators, enabling observations and modifications to enhance data accuracy and insights",
      techStack: [
        "React",
        "TypeScript",
        "Redux Toolkit",
        "React Query (useQuery)",
        "Antd",
        "Server-Sent Events (EventSource)",
        "Jest + React Testing Library",
      ],
      image:
             "https://images.unsplash.com/photo-1629538745524-5b748fddac9f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhciUyMHJvYWR8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "E-Butler",
      description:
      "E-Butler is a comprehensive management system designed for organizations such as hotels, malls, and hospitals. It provides a platform for these organizations to manage their services efficiently. The Super Admin feature allows for privileged access to manage and avail services from the management system.",
     techStack: [
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Antd",
        "One-Signal",
        "Jest + React Testing Library",
      ],
      image:
        "https://images.unsplash.com/photo-1659626890153-7421275f4b74?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmVzdHVyYW50fGVufDB8fDB8fHww",
    },
       {
      title: "RecDeck (Mobile Application)",
      description:
      "RecDeck is a mobile application designed for sports enthusiasts to connect and engage in sports events.The platform allows users to book premium facilities, join events, create groups, and explore various sports events. It provides features for event creation, management, and notifications, enhancing the user experience within the sports community.",
      techStack: [
        "React Native",
        "React Navigation",
        "Redux Toolkit",
        "Socket.IO",
        "Deep Linking",
        "React Hook Form",
        "Jest + React Native Testing Library",
      ],
      image:
        "https://plus.unsplash.com/premium_photo-1708696216271-08eabc01616a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    },
      {
      title: "TruFit - (Web and Mobile Application)",
      description:
      "TruFit is a comprehensive project focusing on health management, athlete, meet the coaches, news, and live workouts. It includes workouts for autism people and for everyone.",
        techStack: [
          "React",
        "React Native",
        "React Navigation",
        "Redux Toolkit",
        "Stripe Payment Integration",
        "ReactStrap",
        "AsyncStorage",
      ],
      image:
        "https://images.unsplash.com/photo-1623874514711-0f321325f318?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z3ltfGVufDB8fDB8fHww",
    },
     {
      title: "Jive – (Web and Mobile Application) ",
      description:
   "Jive is dedicated to creating innovative events with a focus on creativity and professionalism. The platform offers services for venue arrangement, entertainment, catering, decoration, and hospitality staffing. Jive’s solution includes both a mobile app for end-users and an admin portal for event management, ensuring seamless interaction and event coordination.",
      techStack: [
        "React",
        "React Native",
        "React Navigation",
        "Redux Toolkit",
        "RTK Query",
        "React Native Paper",
        "React Hook Form",
        "Socket.IO",
        "Jest + React Native Testing Library",
      ],
      image:
        "https://plus.unsplash.com/premium_photo-1664790560123-c5f839457591?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    },
        {
      title: "Beythak",
      description:
    "Beythak is a mobile application for the agriculture sector. It includes two web applications: one for the admin side and another for the business owner. The admin panel is used to manage and control all app activities, while the analytics panel provides detailed graphical representations and data breakdowns for the owner to analyze business performance.",
      techStack: [
        "React",
        "React Navigation",
        "Redux",
        "React Hook Form",
        "Jest + React Testing Library",
      ],
      image:
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
  },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-in-bottom");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    const cards = containerRef.current?.querySelectorAll(".project-card");
    if (cards) {
      cards.forEach((card) => {
        observer.observe(card);
        card.classList.add("opacity-0");
      });
    }

    return () => {
      if (cards) {
        cards.forEach((card) => {
          observer.unobserve(card);
        });
      }
    };
  }, []);

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-2 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Highlighting some of my recent work and technical achievements
          </p>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card glass-morphism rounded-xl overflow-hidden hover-lift transition-all duration-500"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs font-medium px-2 py-1 rounded-full neo-blur"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
