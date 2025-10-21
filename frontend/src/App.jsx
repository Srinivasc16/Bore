import React from "react";
import Navbar from "./Navbar";
import Overview from "./Overflow";
import VideoSection from "./VideoSection";
import Contact from "./Contact";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Overview />
        <VideoSection />
        <Contact />
      </div>
      <footer className="text-center py-6 bg-blue-700 text-white mt-10">
        &copy; 2025 BORE Scheduler Project. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
