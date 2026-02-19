"use client";

import { CodeBracketIcon, ComputerDesktopIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Navbar from "./components/Navbar";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white relative overflow-hidden">

      <Navbar /> {/* Navbar einfügen */}

      {/* Hero Section */}
        <section className="text-center py-28 px-6 bg-gradient-to-b from-purple-100 to-white relative overflow-hidden">
          {/* Floating background shapes */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-300 rounded-full opacity-30 animate-pulse-slow"></div>
          <div className="absolute -bottom-15 -right-20 w-96 h-96 bg-purple-300 rounded-full opacity-30 animate-pulse-slow"></div>

      {/*  Profile Image */}
      <div className="relative z-10">
        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-44 h-44 rounded-full mx-auto mb-6 border-4 border-purple-600 shadow-2xl transform hover:scale-105 transition-transform duration-500"
        />
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-800">
          Hey, Friends! 👋
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 leading-relaxed">
          I'm Liza. Learning about tech, finance, soccer, psychology, and everything in between. I share my thoughts and projects here. Welcome to my thoughts!
        </p>
      </div>
        </section>


      {/* About Me Section */}
      <section id="about" className=" px-8 py-15 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">About Me</h3>
          <p className="md:text-xl text-gray-600 mb-4">
            
            Heyo, mein Name ist Liza, ich studiere Wirtschaftsinformatik an der Universität in Hamburg. In meiner Freizeit spiele ich Fußball beim SV Henstedt Ulzburg und treibe generell gerne Sport.
            In meiner Freizeit lerne ich meist neue Dinge und möchte diese auf meine eigene Art teilen. 

          </p>

          <p className="md:text-xl text-gray-600 mb-4">

            Eine Sache die ich neben dem Studium besser lernen möchte ist das Programmieren.
            Dafür dachte ich, ist es am besten einfach eine Webseite zu bauen und gelerntes hier online festzuhalten. Sowohl für mich, als auch für andere, die einen ähnlichen Weg gehen.
            Mal sehen wo die Reise hingeht. Hier geht es auf jeden Fall zu meiner 
            <a href="/code-journey" className="text-purple-600 hover:underline"> Code-Journey </a>.

          </p>
          
        </div>
      </section>

            

    <Footer />
        
    </div>
  );
}
