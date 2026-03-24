import React from "react";
import { useNavigate } from "react-router-dom";

function OpenAccount({ onSignUp, isNavigating = false }) {
  const navigate = useNavigate();

  const handleSignupClick = () => {
    if (isNavigating) return;
    if (onSignUp) {
      onSignUp();
      return;
    }
    navigate("/signup");
  };

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <div className="col-12">

          <h1 className="mt-5">Open a StockZen account</h1>

          <p className="mt-3">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </p>

          <button
            className="cta-signup-btn fs-5 mt-4"
            style={{ padding: "10px 30px" }}
            onClick={handleSignupClick}
            disabled={isNavigating}
          >
            Sign up Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
