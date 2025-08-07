import { motion } from "framer-motion";
import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";

function HomePage() {
  return (
    <>
      <Navbar />
      <div className="relative w-full h-screen overflow-hidden">
        <Parallax pages={3} className="w-full h-full">

          {/* HERO Section */}
          <ParallaxLayer offset={0} speed={0.3}>
            <motion.div 
              initial={{ opacity: 0, y: -50 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 1 }}
              className="flex flex-col justify-center items-center text-center h-screen px-6 bg-gradient-to-r from-blue-100 to-purple-100"
            >
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ duration: 2 }}
                className="max-w-3xl"
              >
                <h1 className="bg-clip-text mb-4">
                  JOBSBASE
                </h1>
                <p className="text-lg md:text-xl mb-8">
                  Your Ultimate Destination for Career Heroes! Unlock Opportunities, Build Your Legacy, and Join the Workforce Revolution.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <NavLink to="/about" className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition">Learn More</NavLink>
                  <NavLink to="/login" className="px-6 py-3 border border-blue-500 text-blue-500 font-semibold rounded-lg hover:bg-blue-100 transition">Get Started</NavLink>
                </div>
              </motion.div>
            </motion.div>
          </ParallaxLayer>

          {/* INFO CARDS Section */}
          <ParallaxLayer offset={1} speed={0.5}>
            <div className="container mx-auto py-20 px-6">
              <h2 className="text-3xl font-bold text-center mb-12">What Makes JobsBase Different?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[ 
                  { title: "Career-Focused", desc: "Connect with top companies, industry experts, and mentors to guide your career journey." },
                  { title: "AI-Driven Matches", desc: "Our AI system finds the perfect job for you based on your skills, interests, and goals." },
                  { title: "Skill-Building Resources", desc: "Access exclusive tutorials, webinars, and industry insights to level up your professional game." },
                  { title: "Global Reach", desc: "Find opportunities not just locally, but worldwide – your future knows no borders!" },
                  { title: "Real-Time Updates", desc: "Stay ahead of the curve with real-time job market trends, salary insights, and company news." },
                  { title: "Community Vibes", desc: "Join a network of passionate professionals, attend events, and grow together." }
                ].map((card, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="p-6 bg-white rounded-xl shadow-md"
                  >
                    <h4 className="text-xl font-semibold mb-2">{card.title}</h4>
                    <p className="text-gray-600">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </ParallaxLayer>

          {/* FINAL CALL-TO-ACTION */}
          <ParallaxLayer offset={2} speed={0.3}>
            <div className="flex flex-col justify-center items-center text-center h-screen px-6">
              <motion.h2 className="text-3xl md:text-4xl font-bold mb-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
                Ready to Join the Workforce Revolution?
              </motion.h2>
              <motion.p className="mb-8 max-w-2xl text-lg" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}>
                Whether you're a job seeker or an employer, JobsBase is your launchpad to the future. Find your dream job, discover talent, and make your mark on the world.
              </motion.p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <NavLink to="/login" className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition">Sign In</NavLink>
                <NavLink to="/about" className="px-6 py-3 border border-blue-500 text-blue-500 font-semibold rounded-lg hover:bg-blue-100 transition">Learn More</NavLink>
              </div>
            </div>
          </ParallaxLayer>

        </Parallax>
      </div>
    </>
  );
}

export default HomePage;
