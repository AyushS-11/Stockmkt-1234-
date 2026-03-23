import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Watchlist from "./Watchlist";
import Summary from "./Summary";
import TopBar from "./TopBar";
import Orders from "./pages/Orders";
import Holdings from "./pages/Holdings";
import Positions from "./pages/Positions";
import Funds from "./pages/Funds";
import Apps from "./pages/Apps";
import TradeModal from "./TradeModal";
import "./Dashboard.css";

const API_BASE_URL = "http://localhost:3002/api";

function Dashboard() {
  const [watchlist, setWatchlist] = useState([]);
  const [holdings, setHoldings] = useState([]);
  const [positions, setPositions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [isSubmittingTrade, setIsSubmittingTrade] = useState(false);
  const [tradeError, setTradeError] = useState("");
  const [activeTrade, setActiveTrade] = useState(null);

  const loadDashboardData = useCallback(async () => {
    setIsLoading(true);
    setPageError("");

    try {
      const responses = await Promise.all([
        fetch(`${API_BASE_URL}/watchlist`),
        fetch(`${API_BASE_URL}/holdings`),
        fetch(`${API_BASE_URL}/positions`),
        fetch(`${API_BASE_URL}/orders`),
      ]);

      const failedResponse = responses.find((response) => !response.ok);

      if (failedResponse) {
        throw new Error("Failed to load dashboard data");
      }

      const [watchlistData, holdingsData, positionsData, ordersData] = await Promise.all(
        responses.map((response) => response.json())
      );

      setWatchlist(watchlistData);
      setHoldings(holdingsData);
      setPositions(positionsData);
      setOrders(ordersData);
    } catch (error) {
      setPageError(
        "Dashboard data could not be loaded. Make sure the backend is running on port 3002."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleTradeOpen = (side, stock) => {
    setTradeError("");
    setActiveTrade({
      side,
      symbol: stock.name,
      price: Number(stock.price || 0),
    });
  };

  const handleTradeClose = () => {
    if (isSubmittingTrade) {
      return;
    }

    setTradeError("");
    setActiveTrade(null);
  };

  const handleTradeSubmit = async (payload) => {
    setIsSubmittingTrade(true);
    setTradeError("");

    try {
      const response = await fetch(`${API_BASE_URL}/trades`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...payload,
          qty: Number(payload.qty),
          price: Number(payload.price),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Trade failed");
      }

      setActiveTrade(null);
      await loadDashboardData();
    } catch (error) {
      setTradeError(error.message);
    } finally {
      setIsSubmittingTrade(false);
    }
  };

  const summaryProps = useMemo(() => ({ holdings }), [holdings]);

  return (
    <div className="dashboard-container">
      <TopBar />
      <div className="dashboard-content">
        <div className="watchlist-section">
          <Watchlist stocks={watchlist} onTrade={handleTradeOpen} isLoading={isLoading} />
        </div>

        <div className="main-content">
          {pageError ? <div className="dashboard-alert error">{pageError}</div> : null}
          {!pageError && isLoading ? (
            <div className="dashboard-alert">Loading dashboard data...</div>
          ) : null}

          <Routes>
            <Route index element={<Summary {...summaryProps} />} />
            <Route path="orders" element={<Orders orders={orders} />} />
            <Route path="holdings" element={<Holdings holdings={holdings} />} />
            <Route path="positions" element={<Positions positions={positions} />} />
            <Route path="funds" element={<Funds />} />
            <Route path="apps" element={<Apps />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </div>

      <TradeModal
        isOpen={Boolean(activeTrade)}
        trade={activeTrade}
        onClose={handleTradeClose}
        onSubmit={handleTradeSubmit}
        isSubmitting={isSubmittingTrade}
        errorMessage={tradeError}
      />
    </div>
  );
}

export default Dashboard;
