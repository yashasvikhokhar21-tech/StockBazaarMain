import React from 'react';
function Pricing() {
    return ( 
        <div className='container'>
            <div className='row p-5 mt-5'>
                <div className='col-4'>
                     <h1 className='mb-3 fs-3'>Unbeatable Pricing</h1>
                     <p className='text-muted'>We offer the most competitive pricing in the market, ensuring you get the best value for your money.</p>
                     <a href='/pricing' style={{ textDecoration: 'none' }}>See Pricing <i className="fa-solid fa-arrow-right-long"></i></a>
                </div>

                <div className='col-2'>
                    
                </div>

                <div className='col-6'>
                    <div className='row'>
                        <div className='col-6 border text-center p-4'>
                            <h1 className='mb-3'>₹0</h1>
                            <p className='text-muted'>Zero brokerage on equity delivery trades, making it cost-effective for long-term investors.</p>
                        </div>

                        <div className='col-6 border text-center p-4'>
                            <h1 className='mb-3'>₹20</h1>
                            <p className='text-muted'>Low brokerage on equity intraday trades, making it affordable for active traders.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;