import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CoursesSection from "./components/CourseSection";
import Herosection2 from "./components/Herosection2";
import MentorsSection from "./components/Mentorsection";
import TestimonialsSection from "./components/TestimonialsSection";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <CoursesSection/>
      <Herosection2/>
      <MentorsSection/>
      <TestimonialsSection/>
      
    </div>
  );
}

export default App;
