import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Store - Scott Glorioso",
  description: "Scott Glorioso store, coming soon.",
};

export default function Page() {
    return (
        <div className="flex flex-col items-center justify-center">
        <h1 className="text-3xl justify-center font-semibold text-white text-cetner mt-40">Store coming soon.</h1>
        </div>
    );
}
