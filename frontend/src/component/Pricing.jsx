import React from "react";
import './Pricing.css'

const Pricing = () => {
  return (
    
  
    <div className="charges">

      <h2>Charges</h2>
      <p>List of all charges and taxes</p>

      <div className="chargeimg">

        <div className="chargecard">
          <img
            src="https://zerodha.com/static/images/pricing-eq.svg"
            alt="Equity"
          />

          <h2>Free equity delivery</h2>

          <p>
            All equity delivery investments (NSE, BSE) are absolutely free —
            ₹0 brokerage.
          </p>
        </div>

        <div className="chargecard">
          <img
            src="https://zerodha.com/static/images/other-trades.svg"
            alt="Other Trades"
          />

          <h2>Intraday and F&O trades</h2>

          <p>
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
            Flat ₹20 on all option trades.
          </p>
        </div>

        <div className="chargecard">
          <img
            src="https://zerodha.com/static/images/pricing-eq.svg"
            alt="Mutual Fund"
          />

          <h2>Free direct MF</h2>

          <p>
            All direct mutual fund investments are absolutely free —
            ₹0 commissions & DP charges.
          </p>
        </div>
      </div>
</div>
  );
};

export default Pricing;