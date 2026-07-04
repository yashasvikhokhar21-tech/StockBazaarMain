import React from 'react';

function Hero() {
    const getDashboardUrl = () => {
        if (typeof window === 'undefined') {
            return '/dashboard/';
        }

        const { protocol, hostname, port } = window.location;
        const dashboardPort = 3002;

        if (port === String(dashboardPort)) {
            return `${protocol}//${hostname}:${dashboardPort}/dashboard/`;
        }

        return `${protocol}//${hostname}:${dashboardPort}/dashboard/`;
    };

    return ( 
        <div className='container p-5 mt-5 mb-5'>
            <div className='row justify-content-center text-center'>
                <div className='col-12'>
                    <a href={getDashboardUrl()}>
                        <img src='/media/images/homeHero.png' alt='Home Hero' className='img-fluid mb-5' style={{ cursor: 'pointer' }} />
                    </a>
                </div>
                <div className='col-12'>
                    <h1 className='mt-4'>Invest in Everything</h1>
                    <p className='mb-4'>
                        Invest in stocks, ETFs, options, and crypto, all commission-free. Plus, get the tools you need to grow.
                    </p>
                    <a className='btn btn-primary p-3 fs-5 mb-4' href='#/signup' style={{ maxWidth: '220px', width: '100%', display: 'inline-block' }}>
                        Sign Up Now
                    </a>
                </div>
            </div>
        </div>
     );
}

export default Hero;