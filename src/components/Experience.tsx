import { useRef, useEffect } from "react";

type ExperienceItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
};

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const experienceItems: ExperienceItem[] = [
    {
      title: "Senior Frontend Engineer",
      company: "Veroke",
      location: "Islamabad, Pakistan",
      period: "June 2022 - Present",
      achievements: [
        "Currently serving as a Front-End Developer, specializing in building dynamic, scalable, and user-friendly applications using React and React-Native and JavaScript.",
        "Collaborate with product managers and cross-functional teams to define project goals, scope, and deliverables.",
        "Write structured JavaScript code for developing efficient applications.",
        "Optimize app performance and enhance user experience through performance profiling and tuning.",
        "Stay abreast of the latest advancements in React, mobile app development, and related technologies.",
        "Automated code quality checks using Husky, lint-staged, and commit-lint for enforcing commit message conventions, improving the development workflow.",
        "Maintained transparent communication with the Project Manager and client, providing regular project status updates and addressing challenges proactively.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "01 Hire",
      location: "Islamabad, Pakistan",
      period: "January 2021 - May 2022",
      achievements: [
        "Worked as a Front-end developer to design and develop web applications using React.js, JavaScript, HTML & CSS.",
        "Created web portals using Next.js to improve user experiences and expand mobile application functionality.",
        "My responsibilities also include understanding and integrating Web APIs to complete the end-to-end flow of an application.",
        "Created responsive and dynamic web applications using the MERN stack",
        "Effectively communicated with clients, providing regular updates and addressing concerns and suggestions to achieve project goals.",
        "Played an instrumental role in improving user experience and enhancing business workflows through feature rich, data-driven dashboards and applications."
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-in-left");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    const items = containerRef.current?.querySelectorAll(".experience-item");
    if (items) {
      items.forEach((item) => {
        observer.observe(item);
        item.classList.add("opacity-0");
      });
    }

    return () => {
      if (items) {
        items.forEach((item) => {
          observer.unobserve(item);
        });
      }
    };
  }, []);

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-2 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A journey through my career development and achievements
          </p>
        </div>

        <div className="max-w-4xl mx-auto" ref={containerRef}>
          {experienceItems.map((item, index) => (
            <div
              key={index}
              className="experience-item mb-12 relative pl-8 md:pl-12"
            >
              {/* Timeline connector */}
              {index < experienceItems.length - 1 && (
                <div className="absolute left-3 md:left-5 top-5 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent"></div>
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 md:left-2 top-1 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
              </div>

              <div className="glass-morphism rounded-xl p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.company} | {item.location}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-accent px-3 py-1 rounded-full neo-blur inline-block">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2">
                  {item.achievements.map((achievement, achievementIndex) => (
                    <li
                      key={achievementIndex}
                      className="flex items-start gap-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-accent flex-shrink-0 mt-0.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
