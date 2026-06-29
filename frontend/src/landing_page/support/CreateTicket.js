import React from "react";

function CreateTicket() {
  return (
    <section className=" py-5">
      <div className="container">
        <h3 className="mb-5 mt-5">
          To create a ticket, please select an option below:
        </h3>
        <div className="row">
          <div className="col-md-4">
            <div className="support-hero-feature ">
              <h4>
                <i className="fa-solid fa-circle-plus"></i> Account Opening
              </h4>
              <ul className="support-hero-list">
                <li>
                  <a href="#!">24/7 phone support</a>
                </li>
                <li>
                  <a href="#!">Email assistance</a>
                </li>
                <li>
                  <a href="#!">Live chat support</a>
                </li>
                <li>
                  <a href="#!">Multilingual help</a>
                </li>
                <li>
                  <a href="#!">Account opening process</a>
                </li>
                <li>
                  <a href="#!">Document requirements</a>
                </li>
                <li>
                  <a href="#!">Troubleshooting account issues</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="support-hero-feature ">
              <h4>
                {" "}
                <i className="fa-regular fa-circle-user"></i> Your Zerodha
                Account{" "}
              </h4>
              <ul className="support-hero-list">
                <li>
                  <a href="#!">Comprehensive guides</a>
                </li>
                <li>
                  <a href="#!">Video tutorials</a>
                </li>
                <li>
                  <a href="#!">FAQs and tips</a>
                </li>
                <li>
                  <a href="#!">Trading articles </a>
                </li>
                <li>
                  <a href="#!">Investment strategies</a>
                </li>
                <li>
                  <a href="#!">Platform navigation</a>
                </li>
                <li>
                  <a href="#!">Account management</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="support-hero-feature">
              <h4>
                <i className="fa-solid fa-indian-rupee-sign"></i> Funds
              </h4>
              <ul className="support-hero-list">
                <li>
                  <a href="#!">Deposit and withdrawal queries</a>
                </li>
                <li>
                  <a href="#!">Bank transfer issues</a>
                </li>
                <li>
                  <a href="#!">Instrumentation queries</a>
                </li>
                <li>
                  <a href="#!">Add money queries</a>
                </li>
                <li>
                  <a href="#!">Withdrawal delays</a>
                </li>
                <li>
                  <a href="#!">Refund status</a>
                </li>
                <li>
                  <a href="#!">Payment gateway issues</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="support-hero-feature">
              <h4 className="support-heading-kite">
                <i className="fa-solid fa-line-chart support-icon-kite"></i> Kite
              </h4>
              <ul className="support-hero-list">
                <li><a href="#!">Fast and intuitive trading platform</a></li>
                <li><a href="#!">Real-time charts and analysis</a></li>
                <li><a href="#!">Advanced order types</a></li>
                <li><a href="#!">Portfolio management tools</a></li>
                <li><a href="#!">Mobile and desktop versions</a></li>
                <li><a href="#!">Lightning-fast execution</a></li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
              <div className="support-hero-feature">
                <h4 className="support-heading-console">
                  <i className="fa-solid fa-circle-notch"></i> Console
                </h4>
                <ul className="support-hero-list">
                  <li><a href="#!">Account management dashboard</a></li>
                  <li><a href="#!">View holdings and positions</a></li>
                  <li><a href="#!">Fund transfer and settlement</a></li>
                  <li><a href="#!">Tax documents and reports</a></li>
                  <li><a href="#!">Secure account settings</a></li>
                  <li><a href="#!">Transaction history</a></li>
                </ul>
              </div>
            </div>

             <div className="col-md-4">
              <div className="support-hero-feature ">
                <h4 className="support-heading-coin">
                  <i class="fa-solid fa-coins"></i> Coin
                </h4>
                <ul className="support-hero-list">
                  <li><a href="#!">Investment in mutual funds</a></li>
                  <li><a href="#!">Systematic investment plans</a></li>
                  <li><a href="#!">Curated basket of funds</a></li>
                  <li><a href="#!">Low transaction costs</a></li>
                  <li><a href="#!">Dividend reinvestment options</a></li>
                  <li><a href="#!">Goal-based investing</a></li>
                </ul>
              </div>
            </div>  


        </div>
      </div>
    </section>
  );
}
export default CreateTicket;
