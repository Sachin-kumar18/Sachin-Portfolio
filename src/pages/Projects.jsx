import React from "react";
import PageWrapper from "../components/PageWrapper";
import LMSPreview from "../assets/images/LMSPreview.png";
import ChatApp from "../assets/images/ChatApp.png";
import FoodWeb from "../assets/images/Food-del.png";
const projects = [
  {
    title: "Food Delivery Website",
    subtitle: "Full-Stack Development",
    description:
      "Built a complete online food ordering platform with authentication, real-time cart updates, and integrated payment system using the MERN stack.",
    image: FoodWeb,
    tools: ["React", "Node.js", "MongoDB", "Express"],
    liveLink: "https://food-del-frontend-gyo2.onrender.com",
    githubLink: "https://github.com/Sachin-kumar18/Food_Delievery_website",
  },
  {
    title: "Lecture Management System",
    subtitle: "Full-Stack Web Application",
    description:
      "Developed a complete LMS with course creation tools, interactive quizzes, and analytics dashboard for instructors and students.",
    image: LMSPreview,
    tools: ["React", "Node.js", "MongoDB", "Clerk"],
    liveLink: "https://lms-mpjx.onrender.com",
    githubLink: "https://github.com/Sachin-kumar18/LMS",
  },
  {
    title: "ChatApp",
    subtitle: "Realtime Chat Web Application",
    description:
      "Designed and developed a real-time chat application with intuitive UI, responsive layout, and cross-device compatibility.",
    image: ChatApp,
    tools: ["React", "Socket.io", "Node.js"],
    liveLink: "https://chatapp-frontend-wkbs.onrender.com/",
    githubLink: "https://github.com/Sachin-kumar18/ChatApp",
  },
];

const Projects = () => {
  return (
    <PageWrapper>
      <section className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="relative block text-3xl sm:text-4xl md:text-[38px] font-['Raleway'] font-semibold text-gray-800 mb-5 pb-5">
              About
              <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-16 h-0.5 bg-teal-400 rounded"></span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
              A showcase of selected works — blending creativity, logic, and
              modern technologies to deliver seamless user experiences.
            </p>
          </div>

          {/* Projects List */}
          <div className="flex flex-col space-y-16">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center ${
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                } gap-10`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="mr-2 rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-2 w-full max-w-[500px]"
                  />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                    {project.title}
                  </h2>
                  <h3 className="text-teal-500 text-lg font-medium mb-4">
                    {project.subtitle}
                  </h3>
                  <p className="text-gray-700 mb-5 text-base sm:text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tools */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
                    {project.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-300"
                  >
                    View Case Study
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block m-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-300"
                  >
                    Github Repo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Projects;
