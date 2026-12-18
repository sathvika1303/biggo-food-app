
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increment,
  decrement,
  clearCart
} from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import QRCode from "react-qr-code";

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart);
  let dispatch = useDispatch();

  // Calculate Total Amount
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // UPI Payment Details
  let upiLink = `upi://pay?pa=9398953774@ibl&pn=chikkyStore&am=${totalAmount.toFixed(2)}&cu=INR`;

  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>

          {/* Clear Cart Button */}
          <button
            onClick={() => {
              dispatch(clearCart());
              toast.success("All products removed from cart!");
            }}
            style={{
              backgroundColor: "red",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            Clear Cart
          </button>

          {/* Display Cart Items */}
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <h3>Product Name: {item.name}</h3>

              <h3>Price: ₹{item.price}</h3>

              <h3>Quantity: {item.quantity}</h3>

              <h3>
                Total Price: ₹{item.price * item.quantity}
              </h3>

              {/* Increment Button */}
              <button onClick={() => {
                dispatch(increment(item));
                toast.success(`Product ${item.name} quantity increased!`);
              }}>
                +
              </button>

              {/* Decrement Button */}
              <button onClick={() => {
                if (item.quantity > 1) {
                  dispatch(decrement(item));
                  toast.info(`Product ${item.name} quantity decreased!`);
                } else {
                  toast.warning("Minimum quantity is 1!");
                }
              }}>
                -
              </button>

              {/* Remove Button */}
              <button onClick={() => {
                dispatch(removeFromCart(item));
                toast.error(`Product ${item.name} removed from cart!`);
              }}>
                Remove
              </button>

            </div>
          ))}

          <hr />

          {/* Total Cart Amount */}
          <h1>
            Total Amount: ₹{totalAmount.toFixed(2)}
          </h1>

          <hr />

          {/* UPI Payment QR Code */}
          <div style={{
            textAlign: "center",
            marginTop: "30px",
            padding: "20px"
          }}>

            <h2>💳 UPI Payment</h2>

            <h3>
              Scan UPI QR to Pay ₹{totalAmount.toFixed(2)}
            </h3>

            <div style={{
              backgroundColor: "white",
              padding: "15px",
              display: "inline-block"
            }}>
              <QRCode
                value={upiLink}
                size={200}
              />
            </div>

            <p>UPI ID: 9515034749@axl</p>

            <p>
              Scan this QR code using Google Pay,
              PhonePe or Paytm.
            </p>

          </div>

        </>
      )}

    </div>
  );
}

export default Cart;
