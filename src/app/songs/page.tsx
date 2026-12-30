import type { Metadata } from "next";
import React from "react";
import AllSongs from "../components/AllSongs";

export const metadata: Metadata = {
  title: "All Songs - Scott Glorioso",
  description: "Listen to every song by Scott Glorioso, with lyrics and credits.",
};

const AllSongsPage: React.FC = () => {
  return (
    <div className="bg-black text-white px-4 sm:px-8 py-8 sm:py-12 max-w-screen-xl mx-auto min-h-screen">
      {/* Song List Component */}
      <AllSongs />
    </div>
  );
};

export default AllSongsPage;
