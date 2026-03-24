import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "./Hero";
import Brokerage from "./Brokerage";
import OpenAccount from "../OpenAccount";
import "./PricingPage.css";

function PricingPage() {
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
    <div className={`pricing-page-shell ${isRedirecting ? "pricing-page-shell--exit" : ""}`}>
      <Hero />
      <OpenAccount onSignUp={handleSignupClick} isNavigating={isRedirecting} />
      <Brokerage />
    </div>
  );
}

export default PricingPage;
