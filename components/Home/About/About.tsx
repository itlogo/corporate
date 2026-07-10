import Image from "next/image";
import React from "react";
import AboutProgress from "./AboutProgress";

const About = () => {
  return (
    <div className="pt-16 pb-16 bg-white">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image Content */}
        <div
          data-aos="zoom-in"
          data-aos-anchor-placement="top-center"
          className="relative flex justify-center items-center"
        >
          {/* Main Image */}
          <Image
            src="/images/a3.png"
            alt="About Background"
            width={500}
            height={500}
            className="animate-spin [animation-duration:20s]"
          />

          {/* Centered Image */}
          <Image
            src="/images/a4.png"
            alt="About Illustration"
            width={350}
            height={350}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg md:ml-4 w-[200px] h-[200px] md:w-[350px] md:h-[350px]"
          />
        </div>

        {/* Text Content */}
        <div>
          {/* Subheading */}
          <h1
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="150"
            className="text-blue-700 text-lg font-medium tracking-widest"
          >
            About Us
          </h1>

          {/* Main Heading */}
          <h1
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="300"
            className="text-3xl md:text-5xl font-bold mt-4"
          >
            Innovative Solutions for Digital Success
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="450"
            className="mt-4 text-gray-600 leading-7"
          >
            Payment solutions enable businesses to accept payments from
            customers conveniently and securely, helping improve efficiency,
            customer experience, and business growth.
          </p>

          {/* Progress Content */}
          <AboutProgress />
        </div>
      </div>
    </div>
  );
};

export default About;
