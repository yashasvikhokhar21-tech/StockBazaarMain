import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container p-5">
      <div className="row">
        <div className="col-6 p-3">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h3 className="text-muted">{productName}</h3>
          <p className="text-muted">{productDescription}</p>

          <div className="d-flex gap-3 mt-3">
            <a href={tryDemo}>Try Demo →</a>
            <a href={learnMore} style={{marginLeft: "50px"}}>Learn More →</a>
          </div>

          <div className="d-flex gap-3 mt-3">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
              />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appStoreBadge.svg"
                alt="App Store"
                className="img-fluid"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
