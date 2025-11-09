"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { useMediaQuery } from 'react-responsive'

interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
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
    company: "Pick n Treat",
    role: "Software Developer Intern",
    period: "May 2025 – Nov 2025",
    description:
      "Contributed to the development of scalable full-stack web applications using Next.js, React.js, TypeScript, and PostgreSQL, enhancing performance and reliability.",
    achievements: [
      "Engineered and launched full-stack applications using Next.js, React.js, TypeScript, PostgreSQL, and Amazon SES.",
      "Developed a content-based recommendation system in Python to personalize user experience.",
      "Optimized server infrastructure through architectural refactoring and database indexing, reducing costs by 60%.",
    ],
    color: "from-green-400 to-green-700",
  },
  {
    id: "exp2",
    company: "E-Sanskriti",
    role: "Software Developer Intern",
    period: "Apr 2025 – Aug 2025",
    description:
      "Worked in an international remote internship, building and deploying scalable full-stack applications and improving backend efficiency.",
    achievements: [
      "Developed and deployed 3+ full-stack applications using TypeScript and Next.js impacting 500+ active users.",
      "Optimized database performance and server infrastructure, reducing operational costs by 40%.",
      "Collaborated with a cross-functional team of 8 professionals, delivering high-quality scalable solutions.",
    ],
    color: "from-purple-500 to-indigo-700",
  },
]

export function WorkExperienceSection({
  experiences = defaultExperiences,
  title = "My Professional Journey",
  subtitle = "Work Experience",
  className = "",
}: WorkExperienceSectionProps) {
  const [orbPositions] = useState(() =>
    Array(3)
      .fill(0)
      .map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
      }))
  )
  const [isClient, setIsClient] = useState(false)
  const isMobile = useMediaQuery({ maxWidth: 767 })

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <section
      className={`relative py-32 overflow-hidden bg-gradient-to-b from-background to-background/50 ${className}`}
    >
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
              animation: `float ${10 + i * 2}s infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      <div className="container relative mx-auto px-4">
        <div
          id="experience"
          className="flex flex-col items-center justify-center max-w-6xl mx-auto"
        >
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

          {/* Experience Cards */}
          <div className="grid grid-cols-1 gap-32 w-full">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative"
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
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </section>
  )
}
