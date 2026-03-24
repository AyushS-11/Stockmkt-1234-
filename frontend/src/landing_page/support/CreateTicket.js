import React from "react";

const supportArticleUrl = "https://support.stockzen.com/";
const linkStyle = {
  textDecoration: "none",
  lineHeight: "2.2",
  color: "#666",
  fontSize: "14px",
};

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 mb-5">To create a ticket, select a relevant topic</h1>
        
        {/* Row 1 */}
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Online Account Opening
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Offline Account Opening
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Company, Partnership and HUF Account Opening
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            NRI Account Opening
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Charges at StockZen
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            StockZen IDFC FIRST Bank 3-in-1 Account
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Getting Started
          </a>
        </div>
        
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-user" aria-hidden="true"></i> Your StockZen Account
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Account Modification and Segment Addition
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            DP ID and bank details
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Your Profile
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Transfer and conversion of shares
          </a>
        </div>
        
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-globe" aria-hidden="true"></i> Kite Web and Mobile
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Trading FAQs
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Corporate Actions
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Sentinel
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Kite API
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Pi and other platforms
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Stockreports+
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            GTT
          </a>
        </div>
        
        {/* Row 2 */}
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-money" aria-hidden="true"></i> Funds
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Adding Funds
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Fund Withdrawal
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            eMandates
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Adding Bank Accounts
          </a>
        </div>
        
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-desktop" aria-hidden="true"></i> Console
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Reports
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Ledger
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Portfolio
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            60 Day Challenge
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            IPO
          </a>
        </div>
        
        <div className="col-4 p-4">
          <h5 className="mb-3">
            <i className="fa fa-circle-o" aria-hidden="true"></i> Coin
          </h5>
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Understanding Mutual Funds
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            About Coin
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Buying and Selling through Coin
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Starting an SIP
          </a>
          <br />
          <a href={supportArticleUrl} target="_blank" rel="noreferrer" style={linkStyle}>
            Managing your Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
