import React from 'react';

const Banner = ({
  width,
  height,
  logo,
  products,
  backgroundColor,
  borderColor,
  brandColor,
  productNameColor,
  priceColor,
  oldPriceColor,
}) => {
  const containerStyle = {
    width: `${width}px`,
    height: `${height}px`,
    backgroundColor: backgroundColor || '#F3F3F3',
    border: `1px solid ${borderColor || '#f3f3f3'}`,
  };

  return (
    <div className="modalcontent barmodal" style={containerStyle}>
      <div className="barters">
        <div className="bnr_items">
          <div className="kontakt_logo">
            <a href={logo.url} target="_blank" rel="noopener noreferrer">
              <img src={logo.src} alt="Logo" />
            </a>
          </div>
          <div className="bnr_itm_row">
            {products.map((product, index) => (
              <a
                key={index}
                className="bnr_itm_col"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="b_inner">
                  <div className="bartervr">
                    <div className="flip-card-front">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="full_img">
                      <div className="flip-content">
                        <img src={product.image} alt={product.name} />
                      </div>
                    </div>
                    <div className="barterinfo">
                      {product.oldPrice && (
                        <div className="bfr_price" style={{ color: oldPriceColor || '#323232' }}>
                          <span>{product.oldPrice} ₼</span>
                        </div>
                      )}
                      <div className="barterbut">
                        <div className="bc" style={{ color: priceColor || '#e21e4c' }}>
                          <span>{product.price} ₼</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="b_inner">
                  <h2 className="brand" style={{ color: brandColor || '#1d2123' }}>
                    {product.brand}
                  </h2>
                  <p className="product_name" style={{ color: productNameColor || '#1d2123' }}>
                    {product.name}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;