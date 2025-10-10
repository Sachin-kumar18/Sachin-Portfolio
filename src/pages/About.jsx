import React from "react";
import profileImg from "../assets/profile-img.jpg";
import PageWrapper from "../components/PageWrapper";
import { FaAngleRight } from "react-icons/fa6";

const About = () => {
  return (
    <PageWrapper>
      <main className="bg-white">
        {/* About Section */}
        <section className="py-12 sm:py-16 lg:py-20">
          {/* Section Heading */}
          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 text-center mb-12">
            <h2 className="relative block text-3xl sm:text-4xl md:text-[38px] font-['Raleway'] font-semibold text-gray-800 mb-5 pb-5">
              About
              <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-16 h-0.5 bg-teal-400 rounded"></span>
            </h2>
            <p className="text-gray-700 text-base sm:text-lg lg:text-xl font-['Open Sans'] mt-3 max-w-2xl mx-auto leading-relaxed">
              Turning ideas into reality through clean code, creative thinking,
              and continuous learning.
            </p>
          </div>

          {/* Content */}
          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16">
              {/* Profile Image */}
              <div className="flex justify-center lg:justify-start w-full lg:w-1/3">
                <img
                  src={profileImg}
                  alt="Profile"
                  className="rounded-lg shadow-lg w-56 sm:w-72 md:w-80 lg:w-full object-cover"
                />
              </div>

              {/* Info Content */}
              <div className="w-full lg:w-2/3 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-[30px] font-['Raleway'] text-gray-800 mb-4">
                  Frontend Developer | Web Developer
                  <span className="text-black"> .</span>
                </h2>

                <p className="italic text-gray-600 text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
                  I’m a recent B.Tech graduate from NIT Kurukshetra, passionate
                  about building modern, user-friendly web applications.
                </p>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  {/* Left Info */}
                  <ul className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-gray-700">
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>GitHgub:</strong>
                      <span className="ml-2 break-all">https://github.com/Sachin-kumar18</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>Phone:</strong>
                      <span className="ml-2">+91 9310135541</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>City:</strong>
                      <span className="ml-2">Delhi, India</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>Email:</strong>
                      <span className="ml-2 break-all">
                        0179sachinkumar@gmail.com
                      </span>
                    </li>
                  </ul>

                  {/* Right Info */}
                  <ul className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-gray-700">
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>Degree:</strong>
                      <span className="ml-2">B.Tech | NIT Kurukshetra</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>CGPA:</strong>
                      <span className="ml-2">7.5</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>Status:</strong>
                      <span className="ml-2">Open to Opportunities</span>
                    </li>
                    <li>
                      <FaAngleRight className="inline text-teal-500 mr-2" />
                      <strong>Skills:</strong>
                      <span className="ml-2">
                        React.js | Node.js | JavaScript
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Bottom Paragraph */}
                <p className="py-4 mt-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                  I am a recent B.Tech graduate from NIT Kurukshetra with a
                  strong foundation in software development and problem-solving.
                  Having solved 650+ coding challenges and built projects like
                  an e-commerce website, real-time chat app, and stock
                  dashboard, I am eager to apply my skills in React.js, Node.js,
                  and modern web technologies to real-world challenges.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Skills
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              A versatile developer with a strong foundation in modern web
              technologies.
            </p>
          </div>

          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left Skills */}
            <div className="space-y-6">
              <SkillBar name="HTML" value={100} />
              <SkillBar name="CSS" value={100} />
              <SkillBar name="JavaScript" value={90} />
            </div>

            {/* Right Skills */}
            <div className="space-y-6">
              <SkillBar name="Node.js" value={90} />
              <SkillBar name="React.js" value={85} />
              <SkillBar name="C++" value={80} />
            </div>
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};

// Skill Bar Component
const SkillBar = ({ name, value }) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-gray-700 font-medium text-sm sm:text-base md:text-lg">
          {name}
        </span>
        <span className="text-gray-500 text-sm sm:text-base">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
        <div
          className="bg-teal-500 h-2 sm:h-3 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

export default About;
