import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";
import "./HomePage.css";

import OpenAccount from "../OpenAccount";

function HomePage() {
  const navigate = useNavigate();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const timeoutRef = useRef(null);

  const handleSignupClick = useCallback(() => {
    if (isRedirecting) return;
    setIsRedirecting(true);
    timeoutRef.current = setTimeout(() => {
      navigate("/signup");
    }, 400);
  }, [isRedirecting, navigate]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className={`home-page-shell ${isRedirecting ? "home-page-shell--exit" : ""}`}>
      <Hero onSignUp={handleSignupClick} isNavigating={isRedirecting} />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount onSignUp={handleSignupClick} isNavigating={isRedirecting} />
    </div>
  );
}

export default HomePage;
