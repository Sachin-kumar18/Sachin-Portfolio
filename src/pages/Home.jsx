import React from "react";
import heroImg from "../assets/images/hero-bg.jpg";
import PageWrapper from "../components/PageWrapper";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <PageWrapper>
      <section
        id="hero"
        className="relative h-[100vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="bg-black/40 absolute inset-0"></div>
        <div className="relative text-center text-white max-w-xl px-4">
          <h2 className="text-sm text-teal-400 md:text-5xl font-bold mb-4">
            Sachin Kumar
          </h2>
          <p className="text-sm text-black md:text-xl mb-6">
            Problem solver and developer with a love for clean design and
            scalable code.
          </p>
          <Link
            to="/about"
            className="px-6 py-3 bg-teal-500 rounded-full shadow-md hover:bg-teal-600 transition"
          >
            About Me
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
