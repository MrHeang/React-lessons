import React from "react";

  export default function ProductItem({item, addToCart}) {
  return (
      <div className="product__item">
        <img src={item.image} alt={item.name} />
        <div className="product__text">
          <h3>{item.name}</h3>
          <p>{item.price.toLocaleString()} VND</p>
          <button onClick={() =>addToCart(`${key}`)} style={{padding: '5px 10px'}}>addToCart</button>
        </div>
      </div>
  );
}
