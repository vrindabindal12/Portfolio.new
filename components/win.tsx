"use client"

import { motion } from "framer-motion"
import { 
  Award, 
  Code, 
  Users, 
  Star, 
  Trophy,
  Globe,
  BookOpen,
  Sparkles,
  Brush
} from "lucide-react"

export function AchievementsSection() {
  const topRow = [
    {
      name: "CodeZen 2025",
      description: "Secured 3rd place out of 3,000+ participants at CodeZen, GTB4CEC",
      icon: Trophy,
      color: "text-yellow-500"
    },
    {
      name: "UX Verse",
      description: "Won 3rd place for excellence in UI/UX design",
      icon: Award,
      color: "text-purple-500"
    },
    {
      name: "CodeFest",
      description: "Achieved 3rd place among 200+ teams for a full-stack web solution",
      icon: Code,
      color: "text-blue-500"
    }
  ]

  const middleRow = [
    {
      name: "Technovation",
      description: "Ranked 4th out of 800+ teams at Sharda University's Technovation",
      icon: Star,
      color: "text-green-500"
    },
    {
      name: "TuteDude Designathon",
      description: "Ranked 4th in a national level 48-hour online UI/UX design challenge ",
      icon: Brush,
      color: "text-cyan-500"
    },
       {
      name: "Code With DCG",
      description: "Ranked in the Top 10 out of 1000+ participants at Delhi Technological University",
      icon: Globe,
      color: "text-red-500"
    }
  ]

  const bottomRow = [
    {
      name: "Code Nakshatra",
      description: "Finalist among 1000+ participants at TIIPS Greater Noida’s flagship event.",
      icon: BookOpen,
      color: "text-orange-500"
    },
    {
      name: "BVP Hack",
      description: "Ranked in the Top 10 out of 85 teams at Bharati Vidyapeeth’s Hack@BVP in New Delhi.",
      icon: Sparkles,
      color: "text-teal-500"
    },
     {
      name: "HansInnoverse",
      description: "Ranked in the Top 10 out of 300+ teams at Hansraj College",
      icon: Users,
      color: "text-pink-500"
    }
  ]

  return (
    <section id="achievements" className="relative overflow-hidden py-24">
      {/* Radial gradient for the container to give a faded look */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      <div className="container relative mx-auto px-4">
        <div className="flex flex-col items-center justify-center max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative mb-16 text-center"
          >
            <span className="text-primary text-sm font-medium mb-2 block">My Accomplishments</span>
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
              Achievements & Milestones
            </h2>
            <div className="mt-3 flex justify-center">
              <div className="w-20 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40 rounded-full" />
            </div>
          </motion.div>

          {/* Achievements Grid - Top Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto w-full">
            {topRow.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                 <div className="group relative flex flex-col items-center justify-center h-full p-8 rounded-xl bg-white/[0.03] border border-white/10 hover:border-yellow-400 hover:bg-gradient-to-br hover:from-yellow-500/10 hover:to-yellow-400/20 transition-all duration-300">
                  <div className="relative flex items-center justify-center w-14 h-14">
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <achievement.icon className={`w-8 h-8 ${achievement.color} transition-transform group-hover:scale-110`} />
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-white group-hover:text-primary transition-colors">
                    {achievement.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground text-center leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements Grid - Middle Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto w-full mt-6 lg:mt-8">
            {middleRow.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
              >
               <div className="group relative flex flex-col items-center justify-center h-full p-8 rounded-xl bg-white/[0.03] border border-white/10 hover:border-yellow-400 hover:bg-gradient-to-br hover:from-yellow-500/10 hover:to-yellow-400/20 transition-all duration-300">
                  <div className="relative flex items-center justify-center w-14 h-14">
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <achievement.icon className={`w-8 h-8 ${achievement.color} transition-transform group-hover:scale-110`} />
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-white group-hover:text-primary transition-colors">
                    {achievement.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground text-center leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements Grid - Bottom Row */}
         {/* Achievements Grid - Bottom Row */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto w-full mt-6 lg:mt-8">
  {bottomRow.map((achievement, index) => (
    <motion.div
      key={achievement.name}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index + 6) * 0.1 }}
    >
      <div className="group relative flex flex-col items-center justify-center h-full p-8 rounded-xl bg-white/[0.03] border border-white/10 hover:border-yellow-400 hover:bg-gradient-to-br hover:from-yellow-500/10 hover:to-yellow-400/20 transition-all duration-300">
        <div className="relative flex items-center justify-center w-14 h-14">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
          <achievement.icon className={`w-8 h-8 ${achievement.color} transition-transform group-hover:scale-110`} />
        </div>
        <h3 className="mt-6 text-lg font-medium text-white group-hover:text-primary transition-colors">
          {achievement.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground text-center leading-relaxed">
          {achievement.description}
        </p>
      </div>
    </motion.div>
  ))}
</div>

        </div>
      </div>
    </section>
  )
}