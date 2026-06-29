import React from 'react';

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container p-5">
      <div className="row">
        
        <div className="col-6 p-5 mt-5">
          <h3 className="text-muted">{productName}</h3>
          <p className="text-muted">{productDescription}</p>

          <div className="d-flex gap-3 mt-3">
            
            <a href={learnMore}>Learn More →</a>
          </div>
        </div>  

        <div className="col-6 p-3">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>      
  );
}

export default RightSection;
