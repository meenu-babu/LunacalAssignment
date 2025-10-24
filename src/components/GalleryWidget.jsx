import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

const GalleryWidget = () => {

  const images = [
    "https://images.pexels.com/photos/417273/pexels-photo-417273.jpeg?cs=srgb&dl=pexels-pixabay-417273.jpg&fm=jpg",
    "https://images.pexels.com/photos/830891/pexels-photo-830891.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
    "https://images.pexels.com/photos/417273/pexels-photo-417273.jpeg?cs=srgb&dl=pexels-pixabay-417273.jpg&fm=jpg",
    "https://wallpapercave.com/wp/wp2003549.jpg",
  ];

 
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    
    if (index < images.length - 3) {
      setIndex(index + 1);
    }
  };

  const handlePrev = () => {
    
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div className="w-full md:w-[600px] bg-black/45 text-white p-6 rounded-2xl shadow-lg">
 
      <div className="flex justify-between items-center mb-4">
        <button className="bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium">
          Gallery
        </button>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-500 transition">
            <Plus size={16} /> ADD IMAGE
          </button>
          <button
            onClick={handlePrev}
            disabled={index === 0}
            className={`p-2 rounded-full ${
              index === 0
                ? "bg-gray-700 opacity-40 cursor-not-allowed"
                : "bg-gray-600 hover:bg-gray-500"
            }`}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            disabled={index >= images.length - 3}
            className={`p-2 rounded-full ${
              index >= images.length - 3
                ? "bg-gray-700 opacity-40 cursor-not-allowed"
                : "bg-gray-600 hover:bg-gray-500"
            }`}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

    
      <div className="flex gap-4 overflow-hidden">
        {images.slice(index, index + 3).map((img, indx) => (
          <div
            key={indx}
            className="flex-shrink-0 w-1/3 bg-gray-800 rounded-xl overflow-hidden perspective  hover-effect "
          >
            <img
              src={img}
              alt={`Slide ${indx}`}
               className="w-full h-40 object-cover"/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;
