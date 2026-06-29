import React from 'react';
function Stats() {
    return (
        <div className='container'>
            <div className='row p-5 mt-5'>
                <div className='col-lg-6 col-md-8 col-sm-10 p-5'>
                    <h1 className='my-5 fs-2'>Trust with confidence</h1>
                    <h2 className='my-3 fs-4'>Customer-first Always</h2>
                    <p className='text-muted'>We are committed to providing our customers with the best possible experience.</p>
                    <h2 className='my-3 fs-4'>No spam gimmicks</h2>
                    <p className='text-muted'>We believe in transparency and honesty in all our dealings with customers.</p>
                    <h2 className='my-3 fs-4'>The StockBazaar Universe</h2>
                    <p className='text-muted'>Join our community of traders and investors who trust us for their financial needs.</p>
                    <h2 className='my-3 fs-4'>Customer Support</h2>
                    <p className='text-muted'>Our dedicated support team is available 24/7 to assist you with any questions or concerns.</p>
                </div>

                <div className='col-lg-6 col-md-8 col-sm-10 p-5 text-center mt-5'>
                    <img src='/media/images/ecosystem.png' style={{ width: '90%' }} alt="Ecosystem" />
                    <div className='text-center mt-3'>
                        <a href='/ecosystem' className='mx-5' style={{ textDecoration: 'none' }}>Explore Our Ecosystem <i className="fa-solid fa-arrow-right-long"></i></a>
                        <a href='/kite' className='mx-5' style={{ textDecoration: 'none' }}>Try Kite Demo<i className="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Stats;