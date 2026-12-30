
import { useState, lazy, Suspense } from "react";

import CartAnimation from "./CartAnimation";
import SpringCard from "./SpringCard";
import MotionShop from "./MotionShop";

const Checkout = lazy(() => import("./Checkout"));

function App() {
  const [checkout, setCheckout] = useState(false);

  return (
    <div>
      {!checkout ? (
        <>
          <CartAnimation />
          <hr />

          <SpringCard />

          <div className="text-center py-4">
            <button
              className="btn btn-success btn-lg"
              onClick={() => setCheckout(true)}
            >
              Complete Checkout
            </button>
          </div>
        </>
      ) : (
        <Suspense
          fallback={
            <div className="text-center p-5">
              Loading success animation...
            </div>
          }
        >
          <Checkout />
        </Suspense>
      )}

      <hr />
      <MotionShop />
    </div>
  );
}

export default App;
