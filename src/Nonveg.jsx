
import React from 'react';
import './Nonveg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

function NonVeg() {
  const nonVegetables = [
    { id: 21, name: 'Chicken', price: 250, image: '🍗' },
    { id: 22, name: 'Mutton', price: 750, image: '🍖' },
    { id: 23, name: 'Fish', price: 200, image: '🐟' },
    { id: 24, name: 'Prawns', price: 400, image: '🍤' },
    { id: 25, name: 'Crab', price: 350, image: '🦀' },
    { id: 26, name: 'Eggs', price: 80, image: '🥚' },
    { id: 27, name: 'Duck', price: 500, image: '🦆' },
    { id: 28, name: 'Turkey', price: 450, image: '🦃' },
    { id: 29, name: 'Lobster', price: 900, image: '🦞' },
    { id: 30, name: 'Squid', price: 300, image: '🦑' },
    { id: 31, name: 'Salmon', price: 600, image: '🐠' },
    { id: 32, name: 'Tuna', price: 500, image: '🐟' },
    { id: 33, name: 'Beef', price: 400, image: '🥩' },
    { id: 34, name: 'Pork', price: 350, image: '🥓' },
    { id: 35, name: 'Chicken Wings', price: 280, image: '🍗' },
    { id: 36, name: 'Quail Eggs', price: 120, image: '🥚' },
    { id: 37, name: 'Mussels', price: 250, image: '🦪' },
    { id: 38, name: 'Oysters', price: 450, image: '🦪' },
    { id: 39, name: 'Sardines', price: 180, image: '🐟' },
    { id: 40, name: 'Lamb', price: 700, image: '🍖' }
  ];

  const dispatch = useDispatch();

  return (
    <div className="nonveg-container">

      <div className="nonveg-grid">
        {nonVegetables.map((item) => (
          <div className="nonveg-card" key={item.id}>
            <div className="nonveg-image">{item.image}</div>

            <h3>{item.name}</h3>

            <p>Price: ₹{item.price} / kg</p>

            <button onClick={() => dispatch(addToCart(item))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default NonVeg;
