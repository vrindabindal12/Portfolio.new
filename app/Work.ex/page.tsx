
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, MotionValue } from "framer-motion";
import { ExternalLink, Award, Briefcase, Calendar, MapPin, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { NavHeader } from "@/components/nav-header";


// Define the type for the experience object
interface Experience {
  role: string;
  company: string;
  employmentType: string;
  location: string;
  locationType: string;
  duration: string;
  description: string;
  certificateLink?: string;
}

const ExperienceCard = ({ experience, index }: { experience: Experience; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="relative ml-8 mb-12 group"
    >
      {/* Connection line to main timeline with pulse effect */}
      <div className="absolute -left-8 top-8 w-8 h-0.5 bg-gradient-to-r from-primary to-[#B3B3B3]">
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary rounded-full"></div>
      </div>

      {/* Experience Box */}
      <div
        className={cn(
          "relative rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6",
          "transition-all duration-300 transform hover:-translate-y-1",
          "hover:bg-black/50 hover:border-white/20 hover:shadow-[0_20px_30px_rgba(255,255,255,0.05)]"
        )}
      >
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-white">{experience.role}</h3>
            </div>
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
            >
              {experience.employmentType}
            </motion.span>
          </div>

          <div className="space-y-3">
            <p className="text-lg font-semibold text-primary flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>{experience.company}</span>
            </p>

            <div className="grid grid-cols-2 gap-2 text-sm text-[#989898]">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{experience.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4" />
                <span>{experience.locationType}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{experience.duration}</span>
              </div>
            </div>
          </div>

          <p className="text-[#989898] leading-relaxed">{experience.description}</p>

          {experience.certificateLink && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={experience.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center space-x-2 px-4 py-2 bg-primary text-black rounded-lg",
                  "relative group overflow-hidden",
                  "hover:bg-primary/90 transition-all duration-300"
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary opacity-0 group-hover:opacity-100 animate-gradient-xy transition-opacity" />
                <ExternalLink className="w-4 h-4 relative z-10" />
                <span className="relative z-10">View Certificates</span>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Train = ({ scrollYProgress, timelineHeight }: { scrollYProgress: MotionValue<number>; timelineHeight: number }) => {
  // Map scrollYProgress (0 to 1) to the timeline height (0 to timelineHeight - train height)
  const trainHeight = 32; // Assuming train is 32px tall (w-8 h-8)
  const yRange = useTransform(scrollYProgress, [0, 1], [0, timelineHeight - trainHeight]);
  const smoothY = useSpring(yRange, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      style={{ y: smoothY }}
      className="absolute left-0 -translate-x-1/2 w-8 h-8 z-10"
    >
      <div>
        <svg viewBox="0 0 24 24" className="w-full h-full text-primary filter drop-shadow-lg">
          <path
            fill="currentColor"
            d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h12v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zm0 2c3.71 0 5.13.46 5.67 1H6.43c.6-.52 2.05-1 5.57-1zM6 7h5v3H6V7zm12 0v3h-5V7h5zm-6 5h2v2h-2v-2zm-4 0h2v2H8v-2zm8 0h2v2h-2v-2z"
          />
        </svg>
      </div>
    </motion.div>
  );
};

const ExperiencePage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [timelineHeight, setTimelineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.1));
      setScrollProgress(progress);
    };

    const updateTimelineHeight = () => {
      if (containerRef.current) {
        const height = containerRef.current.offsetHeight;
        setTimelineHeight(height);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateTimelineHeight);
    handleScroll();
    updateTimelineHeight();

    // Initial height calculation after a short delay to ensure DOM is rendered
    const timeout = setTimeout(updateTimelineHeight, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateTimelineHeight);
      clearTimeout(timeout);
    };
  }, []);

  const experiences: Experience[] = [
    {
      role: "Software Developer Intern",
      company: "Service Brands Tech",
      employmentType: "Internship",
      location: "Toronto, Canada",
      locationType: "Remote",
      duration: "April 2024 - Present",
      description:
        "My responsibilities during the internship are:\nA. Engineered and deployed full-stack web applications with a focus on performance, scalability, and accessibility.\nB. Optimized server infrastructure, resulting in a 60% cost reduction through architectural refactoring and database indexing.\nC. Delivered production-grade features with seamless cross-device functionality",
      certificateLink: "",
    },
    {
      role: "President",
      company: "Kalam",
      employmentType: "Part-time",
      location: "New Delhi, Delhi, India",
      locationType: "Hybrid",
      duration: "July 2023 - Present",
      description:
        "As the President of Kalam – The Literary Society, I have led with a vision to foster creativity, communication, and community among students. I spearheaded the planning and execution of over 10+ literary and cultural events, resulting in a 60% increase in society engagement and participation. From inter-college competitions and writing challenges to speaker sessions and JAMs, each initiative was designed to amplify student voices and build a vibrant literary culture on campus. In this role, I’ve not only refined my leadership, event management, and team coordination skills but also championed inclusive participation by integrating digital content strategies, collaborating with other societies, and leveraging social media to expand our reach.",
      certificateLink: "",
    },
    {
      role: "Junior Council and Technical Team Member",
      company: "The NAMESPACE Community",
      employmentType: "Part-time",
      location: "New Delhi, Delhi, India",
      locationType: "Hybrid",
      duration: "July 2024 - Present",
      description:
        "As a committed member of the Namespace Community, I have actively contributed to initiatives that foster technical growth, collaboration, and inclusivity within the developer ecosystem. As a Web Developer for HackHazards 2025—India’s largest community-run hackathon with over 17,000 participants from 25+ countries—I played a key role in engineering and deploying a scalable, responsive platform using Next.js and Tailwind CSS. I’ve helped design impactful programs, improve developer outreach, and strengthen our online presence. These experiences have sharpened my skills in full-stack development, UI/UX collaboration, and cross-functional teamwork.",
      certificateLink: "",
    },
  ];

  return (
    <div>
      <NavHeader />
      <div
        className={cn(
          "min-h-screen py-20 relative overflow-hidden",
          "bg-black/40 backdrop-blur-xl"
        )}
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-primary/20 via-[#B3B3B3]/20 to-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-primary/20 via-[#B3B3B3]/20 to-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        </div>

        <div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative"
          style={{
            paddingTop: `${8 + scrollProgress * 8}px`,
            paddingLeft: `${scrollProgress * 16}px`,
            paddingRight: `${scrollProgress * 16}px`,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h1 className="text-4xl font-bold text-white mb-6 mt-6">
              My Experiences
            </h1>
            <p className="text-lg text-[#989898] max-w-2xl mx-auto">
              Throughout my professional journey, I&#39;ve had the opportunity to work with diverse teams and contribute to impactful projects across various domains. Each role has helped me grow technically and strategically—sharpening my problem-solving skills, deepening my understanding of real-world product development, and reinforcing my commitment to delivering high-quality, user-focused solutions.
            </p>
          </motion.div>

          <div ref={containerRef} className="relative">
            {/* Timeline line with gradient */}
            <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary to-[#B3B3B3]"></div>

            {/* Animated train */}
            <Train scrollYProgress={scrollYProgress} timelineHeight={timelineHeight} />

            {/* Experience cards */}
            <div className="space-y-8">
              {experiences.map((experience, index) => (
                <ExperienceCard key={index} experience={experience} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
