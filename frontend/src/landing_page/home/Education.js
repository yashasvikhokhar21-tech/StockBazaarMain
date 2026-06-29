import React from 'react';
function Education() {
    return (  
        <div className='container'>
            <div className='row p-5 mt-5'>

                <div className='col-6 mt-5 p-5'>
                    <img src='media/images/education.svg' alt='Education' />
                </div>

                <div className='col-6 mt-5 p-5'>
                     <h1 className='mb-3 fs-3'>Free and Open market Education</h1>
                     <p className='text-muted'>Learn about the stock market and trading strategies with our comprehensive educational resources.</p>
                     <a href='/media' style={{ textDecoration: 'none' }}>Versity<i className="fa-solid fa-arrow-right-long"></i></a>

                     <p className='text-muted mt-5'>We offer the most competitive pricing in the market, ensuring you get the best value for your money.</p>
                     <a href='/pricing' style={{ textDecoration: 'none' }}>Trading Q&A <i className="fa-solid fa-arrow-right-long"></i></a>
              
                </div>

               

                
            </div>
        </div>
    );
}

export default Education;