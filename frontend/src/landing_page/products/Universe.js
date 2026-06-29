import React from "react";

function Universe(imageUrl) {
  return (
    <div className="container p-5 mt-5">
      <div className="row">
        <h1 className="text-muted text-center p-3">The Zerodha Universe</h1>
        <h4 className="text-center">
          Extend your trading and investment experience even further with our
          partner platforms
        </h4>

        <div className="col-4 mt-3">
          <img
            src="media/images/zerodha-fund-house.png"
            alt="Zerodha Fund House"
            className="img-fluid universe-image"
          />

          <p className="text-small text-muted">
            Our asset management venturethat is creating simple and transparent
            indexfunds to help you save for your goals.
          </p>
        </div>

        <div className="col-4 p-3">
          <img
            src="media/images/sensibull.png"
            alt="Sensibull"
            className="img-fluid universe-image"
          />
          <p className="text-small text-muted">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-4 p-3">
          <img
            src="media/images/tijori.svg"
            alt="Tijori"
            className="img-fluid universe-image"
          />
          <p className="text-small text-muted">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-4 mt-3">
          <img
            src="media/images/ditto.png"
            alt="Ditto"
            className="img-fluid universe-image"
          />

          <p className="text-small text-muted">
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>

        <div className="col-4 p-3">
          <img
            src="media/images/smallcase.png"
            alt="Smallcase"
            className="img-fluid universe-image"
          />
          <p className="text-small text-muted">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-4 p-3">
          <img
            src="media/images/streak.png"
            alt="Streak"
            className="img-fluid universe-image"
          />
          <p className="text-small text-muted">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        <button className='btn btn-primary p-2 fs-5 mb-4 mt-3' style={{ width:'20%', margin:'0 auto' }}>Signup For Free</button>
        
      </div>
    </div>
  );
}

export default Universe;
