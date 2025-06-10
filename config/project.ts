export interface Project {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  preview: string;
  tech: string[];
  links: {
    website: string;
    github: string;
    video: string;
  };
  color: string;
}

export const projects: Project[] = [
  {
    id: "wealthwise-platform",
    subtitle: "Smart Investment Assistant",
    title: "WealthWise",
    description: "WealthWise is a modern fintech platform that democratizes access to smart investing through AI-powered tools, expert mentorship, and interactive learning. Users can build investment portfolios using the Gemini API, connect with experienced financial mentors, track goals with visual dashboards, and learn through guides, videos, and market trend analysis. The platform is designed with a seamless Next.js and Tailwind CSS frontend and a robust Node.js and PostgreSQL backend.",
    preview: "https://wealthwise-mw7u.onrender.com/",
    tech: ["Typescript", "Tailwind CSS", "Python", "React", "Node.js", "Express.js", "OpenAI", "Render" , "ShadCN/UI"],
    links: {
      website: "https://wealthwise-mw7u.onrender.com/",
      github: "https://github.com/Anamiiikka/Codezen",
      video: ""
    },
    color: "from-[#10B981] to-[#059669]"
  },
  {
    id: "Medigo",
    subtitle: "Accessible Healthcare on the Move",
    title: "MediGo",
    description: "MediGo is an innovative healthcare transportation platform that bridges the gap between patients and medical facilities. It features real-time maps to locate the nearest hospitals, an SOS alert system with notifications and SMS support, and integration with NGOs and government schemes for financial aid. MediGo ensures timely, affordable access to healthcare, especially in underserved areas. Built with a user-friendly React frontend and powered by a scalable backend, MediGo aims to revolutionize medical accessibility.",
    preview: "https://hansraj-hack.vercel.app/",
    tech: ["Express.js", "React", "Node.js", "TypeScript", "Optimal Character Recognition (OCR)", "OpenAI", "Vercel" , "Map APIs", "Twilio API", "Firebase"],
    links: {
      website: "https://hansraj-hack.vercel.app/",
      github: "https://github.com/nittish03/HANSRAJ_HACK",
      video: "https://www.loom.com/share/52583e6b1b684f6b8570b6751e286809"
    },
    color: "from-[#4F46E5] to-[#7C3AED]"
  },
 // {
  //   id: "Unipay",
  //   subtitle: "University Fee Payment Platform",
  //   title: "Unipay",
  //   description: "A comprehensive and user-friendly fee payment platform designed specifically for university students. This application streamlines the fee payment process and provides fee insights via Discord and payment integration via Razorpay.",
  //   preview: "https://healthsync-nine.vercel.app/",
  //   tech: ["Express.js", "React", "MongoDB", "JavaScript", "Razorpay API", "Discord API", "Xlsx", "Security"],
  //   links: {
  //     website: "https://healthsync-nine.vercel.app/",
  //     github: "https://github.com/samrathreddy/Unipay/",
  //     video: "https://www.loom.com/share/b5639004dbab48be9184a8f39d17499f?t=21"
  //   },
  //   color: "from-[#FFD700] to-[#FFC000]"
  // }
]; 