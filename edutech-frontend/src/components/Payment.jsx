import React from "react";
import { useLocation } from "react-router-dom";
import "../styles/payment.css";
import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";

export default function Payment() {
  const location = useLocation();
  const { courseName, price } = location.state || {
    courseName: "Unknown Course",
    price: 0,
  };

  return (
    <div className="payment-wrapper">
      <div className="payment-container">
        {/* Header */}
        <div className="payment-header">
          {/* <h2>SkyInten</h2> */}
          <p className="secure">
            <span>🔒</span> Secure Checkout
          </p>
        </div>

        {/* --- Course Details ---- */}
        <div className="course-summary">
          <p>
            <strong>Course :</strong> {courseName}
          </p>
          <p>
            <strong>Price :</strong> {price} INR
          </p>
        </div>

        <hr />

        <div className="payment-sections">
          <div className="billing">
            <h3>Billing Details</h3>

            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Phone Number" />
          </div>

          <div className="method">
            <h3>Payment Method</h3>

            <h4>CREDIT CARD / DEBIT CARD</h4>
            <input type="text" placeholder="Card Number" />
            <div className="card-flex">
              <input type="text" placeholder="MM/YY" />
              <input type="text" placeholder="CVV" />
            </div>

            <div className="or-line">OR</div>

            <h4>UPI</h4>
            <div className="upi-options">
              <button className="upi-btn">
                <SiGooglepay size={28} />
              </button>

              <button className="upi-btn">
                <SiPaytm size={28} />
              </button>

              <button className="upi-btn">
                <SiPhonepe size={28} />
              </button>
            </div>
          </div>
        </div>

        <button className="pay-btn">Pay Now</button>
      </div>
    </div>
  );
}
