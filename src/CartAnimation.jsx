
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const products = [
  "Laptop",
  "Mobile",
  "Headphones",
  "Keyboard",
  "Mouse",
  "Smart Watch",
];

export default function CartAnimation() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="container py-4">
      <h2>1. Framer Motion</h2>
      <p>Stagger product cards and animate cart drawer.</p>

      <button
        className="btn btn-dark mb-4"
        onClick={() => setShowCart(true)}
      >
        Cart ({cart.length})
      </button>

      <div className="row g-3">
        {products.map((product, index) => (
          <motion.div
            className="col-md-4"
            key={product}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="card p-3">
              <h5>{product}</h5>
              <button
                className="btn btn-primary"
                onClick={() => setCart([...cart, product])}
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
              style={{ zIndex: 1040 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
            />

            <motion.div
              className="position-fixed top-0 end-0 bg-white shadow p-4 h-100"
              style={{ width: 350, maxWidth: "90vw", zIndex: 1050 }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4 }}
            >
              <button
                className="btn-close float-end"
                onClick={() => setShowCart(false)}
              />
              <h4>Your Cart</h4>

              {cart.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
