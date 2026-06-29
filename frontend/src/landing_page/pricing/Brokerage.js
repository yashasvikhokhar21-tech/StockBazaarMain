import React from 'react';
function Brokerage() {
    return (  
        <div className='container'>
            <div className='row'>
                <div className='col-8'>
                    <a href='#!' style={{textDecoration: 'none'}}><h3 className='text-center' style={{color: 'rgb(56, 126, 209)'}}>Brokerage Calculator</h3></a>
                    <ul className='text-muted p-3'>
                        <li>Call & Trade and RMS auto-squareoff: Additional charges of ₹ 50 per order  </li>
                        <li>DP Charges: ₹ 0.50 per executed order for equity delivery, ₹ 0.01 per executed order for intraday and F&O trades, and ₹ 0.50 per executed order for mutual fund investments.</li>
                        <li>GST: 18% on brokerage and DP charges.</li>
                        <li>SEBI Turnover Charges: ₹ 10 per crore on equity delivery, ₹ 20 per crore on intraday and F&O trades, and ₹ 10 per crore on mutual fund investments.</li>
                        <li>Stamp Duty: Varies by state, typically around 0.003% of the transaction value.</li>
                    </ul>

                    
                </div>
                <div className='col-4'>
                   <a href='#!' style={{textDecoration: 'none'}}> <h3 className='text-center' style={{color: 'rgb(56, 126, 209)'}}>List of Charges</h3></a>
                   
                </div>
            </div>
        </div>
    );
}
export default Brokerage;
