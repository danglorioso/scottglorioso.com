import type { Metadata } from "next";
import React from 'react';
import livePerformances from '../data/livePerfs'; // Import the performance data
import LivePerformanceList from '../components/LivePerfList'; // Import the list component

export const metadata: Metadata = {
  title: "Live Performances - Scott Glorioso",
  description: "Watch videos of Scott Glorioso performing live.",
};

const LivePage: React.FC = () => {
  return (
    <div>
      <LivePerformanceList performances={livePerformances} />
    </div>
  );
};

export default LivePage;
