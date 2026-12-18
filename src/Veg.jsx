

import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function Veg() {
  const vegetables = [
    { id: 1, name: 'Tomato', price: 40, image: '🍅' },
    { id: 2, name: 'Potato', price: 30, image: '🥔' },
    { id: 3, name: 'Onion', price: 35, image: '🧅' },
    { id: 4, name: 'Carrot', price: 50, image: '🥕' },
    { id: 5, name: 'Cabbage', price: 40, image: '🥬' },
    { id: 6, name: 'Broccoli', price: 80, image: '🥦' },
    { id: 7, name: 'Brinjal', price: 45, image: '🍆' },
    { id: 8, name: 'Cucumber', price: 30, image: '🥒' },
    { id: 9, name: 'Capsicum', price: 60, image: '🫑' },
    { id: 10, name: 'Green Chilli', price: 50, image: '🌶️' },
    { id: 11, name: 'Pumpkin', price: 40, image: '🎃' },
    { id: 12, name: 'Cauliflower', price: 45, image: '🥦' },
    { id: 13, name: 'Beetroot', price: 50, image: '🫜' },
    { id: 14, name: 'Radish', price: 35, image: '🥕' },
    { id: 15, name: 'Spinach', price: 30, image: '🥬' },
    { id: 16, name: 'Lady Finger', price: 40, image: '🥒' },
    { id: 17, name: 'Green Peas', price: 70, image: '🫛' },
    { id: 18, name: 'Garlic', price: 100, image: '🧄' },
    { id: 19, name: 'Ginger', price: 80, image: '🫚' },
    { id: 20, name: 'Sweet Corn', price: 60, image: '🌽' }
  ];

  const dispatch = useDispatch();

  return (
  
    <div className="veg-container">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <div className="veg-grid">
        {vegetables.map((item) => (
          <div className="veg-card" key={item.id}>
            <div className="veg-image">{item.image}</div>

            <h3>{item.name}</h3>

            <p>Price: ₹{item.price} / kg</p>

            <button onClick={() => {dispatch(addToCart(item));
							toast.success(`Product ${item.name} added to cart successfully!`);}}>  
		Add to Cart
	</button>
 

          </div>
        ))}
      </div>

    </div>
  );
}

export default Veg;
