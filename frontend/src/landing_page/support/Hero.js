import React from 'react';

function Hero() {
    return (  
     
        <section className="container-fluid" id='support-hero'>
          <div>
            <div className=" p-3" id='supportWrapper'  >
              <h5>Support Portal</h5>
              <a href='#!' style={{color: 'white'}}>Track Tickets</a>

          </div>

          <div className="row p-5" >

            <div className="col-5">
                <h4>Search for an answer or browse help topics to create a ticket</h4>
                <input
                  type="text"
                  className="form-control mt-3"
                  placeholder="Eg. how do i activate F&O, why is my ordergetting rejected.."
                />

                <a href='#!' style={{color: 'white'}}>Track account opening</a>&nbsp;&nbsp;&nbsp;
                <a href='#!' style={{color: 'white'}}>Track segmentactivation</a>&nbsp;&nbsp;&nbsp;
                <a href='#!' style={{color: 'white'}}>Intraday margins</a>&nbsp;&nbsp;&nbsp;
                <a href='#!' style={{color: 'white'}}>Kite user manual</a>
            </div>

            <div className='col-2'></div>

            <div className="col-5">
                <h4>Featured</h4>
                <a href='#!' style={{color: 'white'}}>1. Current Takeovers and Delisting - January 2024</a><br/>
                <a href='#!' style={{color: 'white'}}>2. Latest Intradey Leverages - MIS & CO</a>
            </div>
          </div>


          </div>
        </section>
     
    );
}
export default Hero;
