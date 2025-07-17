"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useMediaQuery } from 'react-responsive'

interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  website: string;
  color: string;
}

interface WorkExperienceSectionProps {
  experiences?: WorkExperience[];
  title?: string;
  subtitle?: string;
  className?: string;
}

const defaultExperiences: WorkExperience[] = [
  {
    id: "exp1",
    company: "Tech Corp",
    role: "Senior Software Engineer",
    period: "2022 - Present",
    description: "Led development of scalable web applications and microservices.",
    achievements: [
      "Architected a cloud-based solution that improved system uptime by 99.9%",
      "Mentored a team of 5 junior developers",
      "Implemented CI/CD pipelines reducing deployment time by 50%"
    ],
    website: "https://techcorp.com",
    color: "from-blue-500 to-blue-700"
  },
  {
    id: "exp2",
    company: "Innovate Solutions",
    role: "Software Engineer",
    period: "2020 - 2022",
    description: "Developed and maintained enterprise-level applications.",
    achievements: [
      "Built a real-time analytics dashboard used by 1000+ daily users",
      "Optimized database queries reducing response time by 40%",
      "Integrated third-party APIs to enhance product functionality"
    ],
    website: "https://innovatesolutions.com",
    color: "from-purple-500 to-purple-700"
  }
]

export function WorkExperienceSection({ 
  experiences = defaultExperiences,
  title = "My Professional Journey",
  subtitle = "Work Experience",
  className = ""
}: WorkExperienceSectionProps) {
  const [orbPositions] = useState(() => 
    Array(3).fill(0).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100
    }))
  )
  const [isClient, setIsClient] = useState(false)
  const isMobile = useMediaQuery({ maxWidth: 767 })

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <section className={`relative py-32 overflow-hidden bg-gradient-to-b from-background to-background/50 ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 mix-blend-normal" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_50%,rgba(0,0,0,0),rgba(0,0,0,0.8))]" />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {orbPositions.map((pos, i) => (
          <div
            key={i}
            className="absolute w-96 h-96 bg-primary/5 rounded-full filter blur-3xl"
            style={{
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              animation: `float ${10 + i * 2}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      <div className="container relative mx-auto px-4">
        <div id="experience" className="flex flex-col items-center justify-center max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mb-20 text-center"
          >
            <motion.span 
              className="text-primary text-sm font-medium mb-3 block text-blue-500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {subtitle}
            </motion.span>
            <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/80">
              {title}
            </h2>
            <div className="mt-4 flex justify-center">
              <div className="w-32 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40 rounded-full" />
            </div>
          </motion.div>

          {/* Experience Grid */}
          <div className="grid grid-cols-1 gap-32 w-full">
            {experiences.map((experience, index) => (
              <div key={experience.id} className="relative">
                <div className="relative group">
                  {/* Curved Path */}
                  <div className="absolute left-0 right-0 top-0 bottom-0 hidden lg:block pointer-events-none">
                    <svg
                      className="absolute inset-0 w-full h-full"
                      preserveAspectRatio="none"
                      viewBox="0 0 100 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d={index % 2 === 0 ? "M50,0 Q65,50 50,100" : "M50,0 Q35,50 50,100"}
                        className={`stroke-2 opacity-50 path-gradient-${index}`}
                        strokeWidth="0.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.4 }}
                      className={`absolute top-1/2 ${index % 2 === 0 ? "right-1/2" : "left-1/2"} -translate-y-1/2 ${index % 2 === 0 ? "translate-x-1/2" : "-translate-x-1/2"}`}
                    >
                      <div className="relative">
                        <div className={`absolute h-6 w-6 -left-3 -top-3 rounded-full blur-[10px] bg-gradient-to-r ${experience.color}`} />
                        <div
                          className={`h-5 w-5 rounded-full relative bg-gradient-to-r ${experience.color}`}
                          style={{
                            boxShadow: "0 0 20px var(--primary), 0 0 40px var(--primary-light)"
                          }}
                        />
                      </div>
                    </motion.div>
                  </div>

                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className={`${index % 2 === 1 ? "lg:order-2" : ""}`}
                    >
                      <div className="group bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10 p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20">
                        <div className="text-xl font-medium mb-4 bg-gradient-to-r from-[#FFD700] to-[#FFC000] text-transparent bg-clip-text transform transition-transform duration-500 group-hover:scale-105">
                          {experience.role}
                        </div>
                        <h3 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 transform transition-transform duration-500 group-hover:translate-x-2">
                          {experience.company}
                        </h3>
                        <p className="text-gray-400 text-lg mb-4 transition-colors duration-500 group-hover:text-gray-300">
                          {experience.period}
                        </p>
                        <p className="text-gray-400 text-lg mb-6 transition-colors duration-500 group-hover:text-gray-300">
                          {experience.description}
                        </p>
                        <ul className="list-disc list-inside text-gray-400 text-lg mb-6 transition-colors duration-500 group-hover:text-gray-300">
                          {experience.achievements.map((achievement, idx) => (
                            <li key={idx}>{achievement}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-4">
                          <Link
                            href={experience.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                            <span className="text-lg">Company Website</span>
                          </Link>
                        </div>
                      </div>
                    </motion.div>

                    {/* Placeholder Image (Optional) */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 50 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
                      className={`relative aspect-video rounded-2xl overflow-hidden border border-white/10 group ${index % 2 === 1 ? "lg:order-1" : ""}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/40" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-gray-400 text-lg">Company Logo Placeholder</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS for animations and gradients */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) }
          50% { transform: translateY(-20px) }
        }
        .path-gradient-0 { stroke: url(#gradient-0); }
        .path-gradient-1 { stroke: url(#gradient-1); }
        .path-gradient-2 { stroke: url(#gradient-2); }
      `}</style>

      {/* SVG Gradients */}
      <svg width="0" height="0">
        <defs>
          {experiences.map((_, index) => (
            <linearGradient key={index} id={`gradient-${index}`} gradientTransform="rotate(90)">
              <stop offset="0%" stopColor={`hsl(${45 + index * 120}, 70%, 50%)`} />
              <stop offset="100%" stopColor={`hsl(${45 + index * 120}, 70%, 60%)`} />
            </linearGradient>
          ))}
        </defs>
      </svg>
    </section>
  )
}