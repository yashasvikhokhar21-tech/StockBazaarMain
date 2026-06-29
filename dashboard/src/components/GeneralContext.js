import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openTradeWindow: (uid, mode) => {},
  closeTradeWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isTradeWindowOpen, setIsTradeWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [tradeMode, setTradeMode] = useState("BUY");

  const handleOpenTradeWindow = (uid, mode = "BUY") => {
    setIsTradeWindowOpen(true);
    setSelectedStockUID(uid);
    setTradeMode(mode);
  };

  const handleCloseTradeWindow = () => {
    setIsTradeWindowOpen(false);
    setSelectedStockUID("");
    setTradeMode("BUY");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenTradeWindow,
        closeBuyWindow: handleCloseTradeWindow,
        openTradeWindow: handleOpenTradeWindow,
        closeTradeWindow: handleCloseTradeWindow,
      }}
    >
      {props.children}
      {isTradeWindowOpen && <BuyActionWindow uid={selectedStockUID} mode={tradeMode} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
