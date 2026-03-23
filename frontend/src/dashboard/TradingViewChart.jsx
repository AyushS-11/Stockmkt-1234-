import React, { useEffect, useRef, useState } from "react";

const SCRIPT_ID = "tradingview-widget-script";

function normalizeSymbol(symbol) {
  if (!symbol) {
    return "NSE:RELIANCE";
  }

  return symbol.includes(":") ? symbol : `NSE:${symbol}`;
}

function TradingViewChart({ symbol }) {
  const containerRef = useRef(null);
  const [isScriptReady, setIsScriptReady] = useState(
    typeof window !== "undefined" && Boolean(window.TradingView)
  );

  useEffect(() => {
    let didCancel = false;
    let script = document.getElementById(SCRIPT_ID);
    let createdScript = false;
    const hostElement = containerRef.current;

    const markReady = () => {
      if (!didCancel) {
        setIsScriptReady(true);
      }
    };

    if (window.TradingView) {
      markReady();
    } else if (script) {
      script.addEventListener("load", markReady);
    } else {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.addEventListener("load", markReady);
      document.body.appendChild(script);
      createdScript = true;
    }

    return () => {
      didCancel = true;

      if (script) {
        script.removeEventListener("load", markReady);
      }

      if (hostElement) {
        hostElement.innerHTML = "";
      }

      if (createdScript && script?.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (!isScriptReady || !containerRef.current || !window.TradingView) {
      return undefined;
    }

    const hostElement = containerRef.current;

    hostElement.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.id = "tradingview_widget";
    widgetContainer.style.height = "100%";
    widgetContainer.style.width = "100%";
    hostElement.appendChild(widgetContainer);

    const widget = new window.TradingView.widget({
      autosize: true,
      symbol: normalizeSymbol(symbol),
      interval: "D",
      timezone: "Asia/Kolkata",
      theme: "dark",
      style: "1",
      locale: "en",
      allow_symbol_change: true,
      hide_top_toolbar: false,
      hide_legend: false,
      withdateranges: true,
      range: "1M",
      studies: ["RSI@tv-basicstudies", "MACD@tv-basicstudies"],
      container_id: "tradingview_widget",
    });

    return () => {
      if (hostElement) {
        hostElement.innerHTML = "";
      }

      if (widget && typeof widget.remove === "function") {
        widget.remove();
      }
    };
  }, [isScriptReady, symbol]);

  return (
    <div className="tv-chart-card">
      <div className="tv-chart-header">
        <div>
          <p className="tv-chart-label">Advanced Chart</p>
          <h3 className="tv-chart-title">{normalizeSymbol(symbol)}</h3>
        </div>
        <p className="tv-chart-meta">Candles, RSI, MACD, 1D / 1W / 1M</p>
      </div>
      <div className="tv-chart-shell">
        <div ref={containerRef} className="tv-chart-widget-host" />
      </div>
    </div>
  );
}

export default TradingViewChart;
