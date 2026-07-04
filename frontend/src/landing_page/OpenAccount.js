import React from 'react';


function OpenAccount() {
    return ( 
        <div className='container p-5 mt-5 mb-5'>
            <div className='row justify-content-center text-center'>
                
                <h1 className='mt-4'>Open an Account</h1>
                <p className='mb-4'>
                    Get started with your investment journey today.
                </p>
                <a className='btn btn-primary p-2 fs-5 mb-4' href='#/signup' style={{ width:'20%', margin:'0 auto' }}>Signup Now</a>
                
            </div>
        </div>
     );
}

export default OpenAccount;