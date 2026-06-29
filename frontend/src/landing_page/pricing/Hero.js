import React from "react";

function Hero() {
  return (
    <section className="pricing-hero py-5">
      <div className="container text-center mt-5">
        <h2 className="mt-5">Charges</h2>
        <h4 className="text-muted mb-5 ">List of all charges and taxes</h4>
       
        <div className="row justify-content-center p-5">
          <div className="col-md-4 mb-4">
            <div className="pricing-hero-card h-100 d-flex flex-column align-items-center text-center">
              <img
                src="media/images/0$.svg"
                alt="Trading charges"
                className="img-fluid mb-3 pricing-hero-image"
              />
              <h2 className='fs-3'>Free equity delivery</h2>
              <h4 className="text-muted mt-3 fs-5">
                All equity delivery investments (NSE, BSE), are absolutely free
                — ₹ 0 brokerage.
              </h4>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="pricing-hero-card h-100 d-flex flex-column align-items-center text-center">
              <img
                src="media/images/20$.svg"
                alt="Taxes"
                className="img-fluid mb-3 pricing-hero-image"
              />
              <h2 className='fs-3'>Intraday and F&O trades</h2>
              <h4 className="text-muted mt-3 fs-5">
                Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
                intraday trades across equity, currency, and commodity trades.
                Flat ₹20 on all option trades.
              </h4>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="pricing-hero-card h-100 d-flex flex-column align-items-center text-center">
              <img
                src="media/images/0$.svg"
                alt="Other fees"
                className="img-fluid mb-3 pricing-hero-image"
              />
              <h2 className='fs-3'>Free direct MF</h2>
              <h4 className="text-muted mt-3 fs-5">
                All direct mutual fund investments are absolutely free — ₹ 0
                commissions & DP charges.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
