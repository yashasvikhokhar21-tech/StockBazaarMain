import React from 'react';

function Hero() {
    return (
        <section className="about-hero py-5">
            <div className="container text-center">
                <h3 className=" fw-bold mx-auto mb-8 p-5 mt-4 text-muted" style={{ maxWidth: '760px' }}>We pioneered the discount broking model in India. Now, we are breaking ground with our technology.</h3>
                
                <hr className="mb-5" />
                <div className="row mt-4 justify-content-center">
                    <div className="col-lg-5 mb-4 p-5 text-start">
                        <div className="about-hero-left text-muted">
                            <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>
                            <p>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>
                            <p>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
                        </div>
                    </div>
                    <div className="col-lg-5 mb-4 p-5 text-start">
                        <div className="about-hero-right text-muted">
                            
                           
                            <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>
                            <p>Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
                            <p>And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="https://zerodha.com/blog" target="_blank" rel="noreferrer">blog</a> or see what the <a href="https://zerodha.com/about" target="_blank" rel="noreferrer">media is saying about us</a> or learn more about our <a href="https://zerodha.com/about" target="_blank" rel="noreferrer">business and product philosophies</a>.</p>
                            <p><a href="https://rainmatter.in" target="_blank" rel="noreferrer">Rainmatter</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;