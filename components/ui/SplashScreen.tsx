"use client";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black splash-screen">

      {/* Glow */}
      <div className="glow"></div>

      {/* Particles */}
      <div className="particles">
        {[...Array(25)].map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* Logo */}
      <img
        src="/logo/toonsaga-logo.png"
        alt="Toonsaga"
        className="logo"
        draggable={false}
      />

      {/* Tagline */}
      <p className="tagline">
        STORIES • EMOTIONS • WORLDS
      </p>

    </div>
  );
}