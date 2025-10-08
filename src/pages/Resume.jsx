// import React from "react";
// import PageWrapper from "../components/PageWrapper";

// const TimelineItem = ({ title, children }) => (
//   <div className="mb-10 relative pl-6 border-l-2 border-teal-400">
//     {/* Circle */}
//     <span className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-2 border-teal-400 rounded-full"></span>
//     <h4 className="text-lg font-bold">{title}</h4>
//     {children}
//   </div>
// );

// const Resume = () => {
//   return (
//     <PageWrapper>
//       <main className="bg-white">
//         {/* Resume Section */}
//         <section id="resume" className="py-16">
//           {/* Section Title */}
//           <div className="container mx-auto px-4 text-center mb-12">
//             <h2 className="relative block text-4xl font-['Raleway'] font-semibold text-gray-800 mb-5 pb-5">
//               Resume
//               <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-16 h-0.5 bg-teal-400 rounded"></span>
//             </h2>
//             <p className="text-gray-800 text-lg font-['open sans'] mt-2">
//               Problem solver with a passion for building user-friendly and
//               scalable applications
//             </p>
//           </div>

//           {/* Resume Content */}
//           <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
//             {/* Left Column */}
//             <div>
//               <h3 className="text-xl font-semibold text-gray-800 mb-6">
//                 Summary
//               </h3>
//               <TimelineItem title="Sachin Kumar">
//                 <p className="italic text-gray-600">
//                   Recent NIT Kurukshetra graduate blending strong algorithmic
//                   skills with hands-on full-stack development to deliver
//                   impactful digital experiences.
//                 </p>
//                 <ul className="list-disc list-inside mt-3 text-gray-700">
//                   <li>Delhi, India</li>
//                   <li>+91 9310135541</li>
//                   <li>0179sachinkumar@gmail.com</li>
//                 </ul>
//               </TimelineItem>

//               <h3 className="text-xl font-semibold text-gray-800 mb-6">
//                 Education
//               </h3>
//               <TimelineItem title="Bachelor of Technology (B.Tech)">
//                 <p className="text-sm text-gray-500">2021 – 2025</p>
//                 <p className="italic text-gray-600">
//                   National Institute of Technology, Kurukshetra
//                 </p>
//                 <ul className="list-disc list-inside mt-2 text-gray-700">
//                   <li>Graduated with CGPA: 7.5 / 10</li>
//                   <li>
//                     Strong foundation in problem-solving, data structures &
//                     algorithms
//                   </li>
//                 </ul>
//               </TimelineItem>

//               <TimelineItem title="📜 Certifications">
//                 <p className="italic text-gray-600">
//                   GeeksforGeeks – Data Structures & Algorithms
//                 </p>
//                 <ul className="list-disc list-inside mt-2 text-gray-700">
//                   <li>
//                     Coursework in arrays, linked lists, trees, graphs & dynamic
//                     programming
//                   </li>
//                   <li>
//                     Solved <strong>650+ LeetCode</strong> and{" "}
//                     <strong>300+ GFG</strong> problems
//                   </li>
//                   <li>
//                     Applied DSA knowledge in real-world coding projects
//                   </li>
//                 </ul>
//               </TimelineItem>

//               <TimelineItem title="🏆 Achievements">
//                 <ul className="list-disc list-inside mt-2 text-gray-700">
//                   <li>
//                     Solved <strong>650+ LeetCode</strong> and{" "}
//                     <strong>300+ GFG</strong> problems
//                   </li>
//                   <li>Ranked in the top 5% in college coding contests</li>
//                   <li>
//                     Finalist in Hackathon 2024 at NIT Kurukshetra
//                   </li>
//                 </ul>
//               </TimelineItem>
//             </div>

//             {/* Right Column */}
//             <div>
//               <h3 className="text-xl font-semibold text-gray-800 mb-6">
//                 Professional Experience
//               </h3>
//               <TimelineItem title="Frontend Developer Intern">
//                 <p className="italic text-gray-600">
//                   Volopay | Feb 2025 – May 2025
//                 </p>
//                 <ul className="list-disc list-inside mt-2 text-gray-700">
//                   <li>
//                     Built an onboarding platform with KYC verification for
//                     compliance and fraud prevention
//                   </li>
//                   <li>
//                     Integrated APIs and worked across{" "}
//                     <strong>Redux, TypeScript, React.js, React Native</strong>
//                   </li>
//                   <li>
//                     Developed React Native screens for company status management
//                     and listings
//                   </li>
//                   <li>
//                     Collaborated with design, backend & product teams in an{" "}
//                     <strong>Agile</strong> environment
//                   </li>
//                 </ul>
//               </TimelineItem>

//               <TimelineItem title="Projects">
//                 <ul className="list-disc list-inside mt-2 text-gray-700">
//                   <li>
//                     <strong>Food Delivery Website</strong> – Built with MERN
//                     stack; features authentication, cart management, and complete
//                     order flow
//                   </li>
//                   <li>
//                     <strong>Real-time Chat App</strong> – Developed with React.js
//                     and Firebase; supports live messaging and media sharing
//                   </li>
//                   <li>
//                     <strong>Stock Dashboard</strong> – Created with Node.js and
//                     APIs for real-time stock visualization and interactive charts
//                   </li>
//                 </ul>
//               </TimelineItem>

//               <TimelineItem title="Skills">
//                 <ul className="list-disc list-inside text-gray-700 space-y-2">
//                   <li>
//                     <strong>Frontend:</strong> React.js, Redux Toolkit, Tailwind
//                     CSS, JavaScript (ES6+)
//                   </li>
//                   <li>
//                     <strong>Backend:</strong> Node.js, Express.js, REST APIs
//                   </li>
//                   <li>
//                     <strong>Database:</strong> MongoDB, Firebase
//                   </li>
//                   <li>
//                     <strong>Programming:</strong> C++, Python, SQL, Data
//                     Structures & Algorithms
//                   </li>
//                   <li>
//                     <strong>Tools:</strong> Git, GitHub, VS Code, Postman, Docker
//                   </li>
//                   <li>
//                     <strong>AI Tools:</strong> ChatGPT, GitHub Copilot, Cursor
//                     AI, Notion AI
//                   </li>
//                 </ul>
//               </TimelineItem>
//             </div>
//           </div>
//         </section>
//       </main>
//     </PageWrapper>
//   );
// };

// export default Resume;
import React from "react";
import PageWrapper from "../components/PageWrapper";

const TimelineItem = ({ title, children }) => (
  <div className="mb-10 relative pl-6 border-l-2 border-teal-400">
    {/* Circle */}
    <span className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-2 border-teal-400 rounded-full"></span>
    <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{title}</h4>
    <div className="mt-2 text-sm sm:text-base text-gray-700 leading-relaxed">{children}</div>
  </div>
);

const Resume = () => {
  return (
    <PageWrapper>
      <main className="bg-white text-gray-800">
        {/* Resume Section */}
        <section id="resume" className="py-10 sm:py-14 lg:py-20">
          {/* Section Title */}
          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 text-center mb-12">
            <h2 className="relative inline-block text-3xl sm:text-4xl md:text-[38px] font-['Raleway'] font-semibold mb-5 pb-3">
              Resume
              <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-16 h-0.5 bg-teal-400 rounded"></span>
            </h2>
            <p className="text-gray-700 text-base sm:text-lg md:text-xl mt-3 max-w-2xl mx-auto leading-relaxed">
              Problem solver with a passion for building user-friendly and scalable applications.
            </p>
          </div>

          {/* Resume Content */}
          <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {/* Left Column */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-6">Summary</h3>
              <TimelineItem title="Sachin Kumar">
                <p className="italic text-gray-600">
                  Recent NIT Kurukshetra graduate blending strong algorithmic skills with
                  hands-on full-stack development to deliver impactful digital experiences.
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1">
                  <li>Delhi, India</li>
                  <li>+91 9310135541</li>
                  <li className="break-all">0179sachinkumar@gmail.com</li>
                </ul>
              </TimelineItem>

              <h3 className="text-lg sm:text-xl font-semibold mb-6">Education</h3>
              <TimelineItem title="Bachelor of Technology (B.Tech)">
                <p className="text-sm text-gray-500">2021 – 2025</p>
                <p className="italic text-gray-600">
                  National Institute of Technology, Kurukshetra
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Graduated with CGPA: 7.5 / 10</li>
                  <li>Strong foundation in problem-solving, data structures & algorithms</li>
                </ul>
              </TimelineItem>

              <TimelineItem title="📜 Certifications">
                <p className="italic text-gray-600">
                  GeeksforGeeks – Data Structures & Algorithms
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Coursework in arrays, linked lists, trees, graphs & dynamic programming</li>
                  <li>
                    Solved <strong>650+ LeetCode</strong> and <strong>300+ GFG</strong> problems
                  </li>
                  <li>Applied DSA knowledge in real-world coding projects</li>
                </ul>
              </TimelineItem>

              <TimelineItem title="🏆 Achievements">
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>
                    Solved <strong>650+ LeetCode</strong> and <strong>300+ GFG</strong> problems
                  </li>
                  <li>Ranked in the top 5% in college coding contests</li>
                  <li>Finalist in Hackathon 2024 at NIT Kurukshetra</li>
                </ul>
              </TimelineItem>
            </div>

            {/* Right Column */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-6">
                Professional Experience
              </h3>
              <TimelineItem title="Frontend Developer Intern">
                <p className="italic text-gray-600">Volopay | Feb 2025 – May 2025</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>
                    Built an onboarding platform with KYC verification for compliance and
                    fraud prevention.
                  </li>
                  <li>
                    Integrated APIs and worked across{" "}
                    <strong>Redux, TypeScript, React.js, React Native</strong>.
                  </li>
                  <li>
                    Developed React Native screens for company status management and listings.
                  </li>
                  <li>
                    Collaborated with design, backend & product teams in an{" "}
                    <strong>Agile</strong> environment.
                  </li>
                </ul>
              </TimelineItem>

              <TimelineItem title="Projects">
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>
                    <strong>Food Delivery Website</strong> – Built with MERN stack; features
                    authentication, cart management, and complete order flow.
                  </li>
                  <li>
                    <strong>Real-time Chat App</strong> – Developed with React.js and Firebase;
                    supports live messaging and media sharing.
                  </li>
                  <li>
                    <strong>Stock Dashboard</strong> – Created with Node.js and APIs for
                    real-time stock visualization and interactive charts.
                  </li>
                </ul>
              </TimelineItem>

              <TimelineItem title="Skills">
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Frontend:</strong> React.js, Redux Toolkit, Tailwind CSS,
                    JavaScript (ES6+)
                  </li>
                  <li>
                    <strong>Backend:</strong> Node.js, Express.js, REST APIs
                  </li>
                  <li>
                    <strong>Database:</strong> MongoDB, Firebase
                  </li>
                  <li>
                    <strong>Programming:</strong> C++, Python, SQL, Data Structures & Algorithms
                  </li>
                  <li>
                    <strong>Tools:</strong> Git, GitHub, VS Code, Postman, Docker
                  </li>
                  <li>
                    <strong>AI Tools:</strong> ChatGPT, GitHub Copilot, Cursor AI, Notion AI
                  </li>
                </ul>
              </TimelineItem>
            </div>
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};

export default Resume;