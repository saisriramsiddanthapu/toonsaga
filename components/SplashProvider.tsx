"use client";

import { useEffect, useState } from "react";
import SplashScreen from "./ui/SplashScreen";

export default function SplashProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {children}
      {showSplash && <SplashScreen />}
    </>
  );
}