import React, { useState, useContext } from "react";
import axios from "axios";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:3002";

const BuyActionWindow = ({ uid, mode = "BUY" }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const isSellMode = mode === "SELL";

  const handleTradeClick = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/newOrder`, {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: isSellMode ? "SELL" : "BUY",
      });

      if (response?.data?.success) {
        generalContext?.closeTradeWindow?.();
        window.location.reload();
      } else {
        setPopupMessage(response?.data?.message || "Failed to place order");
        setShowPopup(true);
      }
    } catch (err) {
      console.error("Failed to place order:", err);
      const message = err?.response?.data?.message || `Failed to place order. Please ensure the backend server is running at ${API_BASE_URL}`;
      setPopupMessage(message);
      setShowPopup(true);
    }
  };

  const handleCancelClick = () => {
    generalContext?.closeTradeWindow?.();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button type="button" className="btn btn-blue" onClick={handleTradeClick}>
            {isSellMode ? "Sell" : "Buy"}
          </button>
          <button type="button" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>

      <Dialog open={showPopup} onClose={() => setShowPopup(false)}>
        <DialogTitle>Trade Status</DialogTitle>
        <DialogContent>{popupMessage}</DialogContent>
        <DialogActions>
          <Button onClick={() => setShowPopup(false)} color="primary">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default BuyActionWindow;
