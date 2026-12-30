import React from 'react';
import { LivePerformance } from '../types/livePerf';

interface LivePerformanceListProps {
  performances: LivePerformance[];
}

const LivePerformanceList: React.FC<LivePerformanceListProps> = ({ performances }) => {
  return (
    <div className="bg-black text-white px-4 sm:px-8 py-8 sm:py-12 max-w-screen-xl mx-auto min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-red-500 mb-6 sm:mb-8 text-center">Live Performances</h1>
      <div className="space-y-8">
        {[...performances]
          .reverse() // Print in reverse order
          .map((performance, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-4 p-4 bg-neutral-900 rounded-xl shadow-lg"
            >
              {/* Text Information Section */}
              <div className="w-full md:w-auto md:flex-1 md:mx-4">
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">{performance.title}</h3>
                <p className="text-base text-gray-400 mb-3">{performance.description}</p>
                <p className="text-sm text-neutral-400">Performed {performance.performanceDate}.</p>
              </div>

              {/* YouTube Video Section */}
              <div className="flex-shrink-0 w-full md:w-2/3">
                {/* Responsive Aspect Ratio Container */}
                <div className="relative w-full aspect-video bg-black rounded-lg">
                  <iframe
                    loading="lazy"
                    src={performance.youtubeLink}
                    title={`YouTube video for ${performance.title}`}
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

            </div>
          ))}
      </div>
    </div>
  );
};

export default LivePerformanceList;
