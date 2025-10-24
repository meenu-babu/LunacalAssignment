import React, { useState } from "react";



const AboutWidget = () => {
   const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="bg-black/45 text-white rounded-2xl p-6">
   
      <div className="flex justify-center gap-6 mb-8">
      
        <button
          onClick={() => setActiveTab("about")}
          className={`flex flex-col items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            activeTab === "about" ? "bg-gray-800 shadow-lg" : "hover:bg-gray-900"
          }`}
        >
         
          <span className="text-sm">About Me</span>
        </button>

        
        <button
          onClick={() => setActiveTab("experience")}
          className={`flex flex-col items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            activeTab === "experience" ? "bg-gray-800 shadow-lg" : "hover:bg-gray-900"
          }`}
        >
          
          <span className="text-sm">Experience</span>
        </button>

        <button
          onClick={() => setActiveTab("recommended")}
          className={`flex flex-col items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            activeTab === "recommended" ? "bg-gray-800 shadow-lg" : "hover:bg-gray-900"
          }`}
        >
        
          <span className="text-sm">Recommended</span>
        </button>
      </div>

     
      <div className="max-w-3xl mx-auto text-gray-300 text-justify">
      Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.

I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
      </div>
    </div>
  );
}

export default AboutWidget