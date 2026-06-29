import React from 'react';
function Hero() {
    return ( 
        <div className='container p-5 mt-5 mb-5'>
            <div className='row justify-content-center text-center'>
                <div className='col-12'>
                    <img src='/media/images/homeHero.png' alt='Home Hero' className='img-fluid mb-5' />
                </div>
                <div className='col-12'>
                    <h1 className='mt-4'>Invest in Everything</h1>
                    <p className='mb-4'>
                        Invest in stocks, ETFs, options, and crypto, all commission-free. Plus, get the tools you need to grow.
                    </p>
                    <button className='btn btn-primary p-3 fs-5 mb-4' style={{ maxWidth: '220px', width: '100%' }}>
                        Sign Up Now
                    </button>
                </div>
            </div>
        </div>
     );
}

export default Hero;