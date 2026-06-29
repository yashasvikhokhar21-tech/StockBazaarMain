import React from 'react';

function Team() {
    return (
        <section className="about-team py-5">
            <div className="container">
                <div className="row align-items-center">
                    <h3 className="mb-3 text-center">People</h3>
                    <div className="col-md-6 mb-4">
                        <div className="about-team-image text-center">
                            <img src="/media/images/nithinKamath.jpg" alt="Nithin Kamath" className="img-fluid rounded-circle" style={{ width: '320px', height: '320px', objectFit: 'cover' }} />
                            <h5 className="mt-3 mb-1">Nitin Kamath</h5>
                            <p className="text-muted mb-0">Founder, CEO</p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="about-team-content text-muted">
                            <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                            <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                            <p>Playing basketball is his zen.</p>
                            <p>Connect on <a href="https://zerodha.com" target="_blank" rel="noreferrer">Homepage</a> / <a href="https://tradingqna.com" target="_blank" rel="noreferrer">TradingQnA</a> / <a href="https://twitter.com/zerodhaonline" target="_blank" rel="noreferrer">Twitter</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Team;