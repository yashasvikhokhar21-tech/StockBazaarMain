import React from 'react';
function Awards() {
    return (
        <div className='container p-5 mt-5'>
            <div className='row p-5 mt-5'>
                <div className='col-lg-6 col-md-8 col-sm-10'>
                    <img src='media/images/largestBroker.svg' alt='Largest Broker' />
                </div>

                <div className='col-lg-6 col-md-8 col-sm-10 mt-2'>
                    <h2 className='mb-4 '>Largest Stock Broker in India</h2>
                    <p className='mb-4'>
                        We are proud to be the largest broker in India, serving millions of customers across the country.
                    </p>

                    <div className='row p-3'>
                        <div className='col-6 '>
                            <ul>
                                <li><p>Currency Derivatives</p></li>
                                <li><p>Commodity Derivatives</p></li>
                                <li><p>Equity Research</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Stocks and IPOs</p></li>
                                <li><p>ETFs and Mutual Funds</p></li>
                                <li><p>Options and Futures</p></li>
                            </ul>
                        </div>
                    </div>

                    <img src='media/images/pressLogos.png' alt='Press Logos' style={{ width: '90%' }} />

                </div>
            </div>
        </div>
    );
}

export default Awards;