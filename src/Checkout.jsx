import { Lottie } from "lottie-react";
import successAnimation from "./assets/Success.json";

function Checkout() {
  return (
    <div className="container text-center py-5">
      <Lottie
        src={successAnimation}
        loop={false}
        autoplay={true}
        style={{ height: 250 }}
      />

      <h2 className="text-success">Payment Successful!</h2>

      <p className="text-muted">
        Your order has been placed successfully.
      </p>

      <button
        className="btn btn-success"
        onClick={() => window.location.reload()}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default Checkout;