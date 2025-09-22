import React from 'react';
import "./Bottles/bottle.css"
const Bottle = ({bottle}) => {
    return (
        <div className='card'>
            <div>
              <img
                className="img"
                src={bottle.image} // already has ?w=300&h=300&fit=crop
                alt={bottle.name}
                width="300"
                height="300"
              />
            </div>
            <div>
              <h2>{bottle.name}</h2>
              <p>{bottle.brand}</p>
              <p>{bottle.size}</p>
              <p>{bottle.price} BDT</p>
            </div>
          </div>
    );
};

export default Bottle;