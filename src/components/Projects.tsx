"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function ProjectCard({
  title,
  year,
  type,
  description,
  tech,
  images,
  live,
  github,
  placeholder = false,
}: {
  title: string;
  year: string;
  type: string;
  description: string;
  tech?: string[];
  images?: string[];
  live?: string;
  github?: string;
  placeholder?: boolean;
}) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div
      className="relative flex flex-col p-4 md:p-2 md:flex-row min-h-80 md:h-full rounded-3xl overflow-hidden bg-white/4 border border-white/10 backdrop-blur-xl"
    >
      {/* CONTENT */}
      <div className="flex flex-col justify-between md:p-4 md:w-1/2">
        <div>
          <span className="inline-block mb-4 px-4 py-1 text-xs rounded-full border border-orange text-orange-400">
            {year} · {type}
          </span>

          <h3 className="text-2xl md:text-3xl font-semibold mb-3 bg-linear-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
            {title}
          </h3>

          <p className="text-sm text-gray-400 leading-relaxed">
            {description}
          </p>

          {tech && (
            <div className="flex flex-wrap gap-2 mt-5">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full border border-white/10 text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {!placeholder && (
          <div className="flex gap-3 mt-6">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-circle"
              >
                ↗
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-circle"
              >
                <i className="devicon-github-original text-[20px]" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* IMAGE SLIDESHOW */}
      {!placeholder && images && images.length > 0 && (
        <div className="relative md:w-1/2 h-60 md:h-full overflow-hidden rounded-2xl md:rounded-r-3xl">
          {images.map((img, idx) => (
            <div
              key={img}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentImage ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
            >
              <Image
                src={img}
                alt={`${title} - ${idx + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}

          {/* INDICATORS */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${idx === currentImage ? "bg-orange-500 w-5" : "bg-white/30"}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative mt-16 md:pt-10 md:pb-10 bg-black overflow-hidden scroll-mt-30"
    >
      {/* HEADING */}
      <div
        className={`
          absolute inset-x-0 top-0 flex justify-center pointer-events-none
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
        `}
      >
        <h2
          className="text-[4rem] sm:text-[5rem] md:text-[5.5rem] font-extrabold tracking-widest bg-linear-to-b from-white/15 to-white/10 bg-clip-text text-transparent select-none"
        >
          PROJECTS
        </h2>
      </div>

      {/* CONTENT */}
      <div
        className="relative z-10 max-w-7xl mx-auto mt-28 sm:mt-32 grid grid-cols-1 md:grid-cols-1 gap-8 md:gap-10 px-6 pb-10"
      >
        <div
          className={`transition-all duration-1000 ease-out delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="Warri Travel Booking Platform"
            year="2025"
            type="Travel & Tourism"
            description="A fully responsive travel booking platform for exploring top destinations like Kerala, Kashmir, and more. Features real-time package browsing, booking inquiries, and global state management with Redux."
            tech={[
              "React.js",
              "Redux",
              "Tailwind CSS",
              "API Integration",
              "Responsive Design"
            ]}
            images={["/warri.png", "/warri_v2.png"]}
          />
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="University Management System"
            year="2024"
            type="Education Technology"
            description="A comprehensive administrative platform for universities to manage student records, attendance, and staff workflows. Built with a full-stack architecture featuring a hierarchical holiday management system."
            tech={[
              "React.js",
              "TypeScript",
              "Node.js",
              "Express.js",
              "MySQL",
              "Redux Toolkit",
              "Tailwind CSS"
            ]}
            images={["/university.png", "/smis.png"]}
          />
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="E-Commerce Web Application"
            year="2024"
            type="Online Retail"
            description="A feature-rich e-commerce store with product filtering, cart management, and secure payment gateway integration. Implemented Redux Toolkit for efficient management of user sessions and order flows."
            tech={[
              "React.js",
              "TypeScript",
              "Redux Toolkit",
              "Tailwind CSS",
              "Payment Gateways",
              "REST APIs"
            ]}
            images={["/ecommerce.png", "/garden.png"]}
          />
        </div>
      </div>
    </section>
  );
}
