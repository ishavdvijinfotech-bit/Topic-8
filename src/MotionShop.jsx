
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 },
  { id: 4, name: "Keyboard", price: 1500 },
];

export default function MotionShop() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [added, setAdded] = useState(null);

  const shouldReduceMotion = useReducedMotion();

  const pageVariants = {
    initial: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 40,
    },
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -40,
    },
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setAdded(product.id);

    setTimeout(() => {
      setAdded(null);
    }, 1000);
  };

  return (
    <div className="container py-4">
      <nav className="navbar navbar-light bg-light px-3 mb-4">
        <h4>Motion Shop</h4>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={() => setPage("home")}
          >
            Home
          </button>

          <button
            className="btn btn-outline-primary"
            onClick={() => setPage("products")}
          >
            Products
          </button>

          <button
            className="btn btn-dark"
            onClick={() => setShowCart(true)}
          >
            Cart ({cart.length})
          </button>
        </div>
      </nav>

      {/* Page Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
          }}
        >
          {page === "home" ? (
            <div className="text-center py-5">
              <h1>Welcome to Motion Shop</h1>
              <p>Explore our products and enjoy shopping.</p>

              <button
                className="btn btn-primary"
                onClick={() => setPage("products")}
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div>
              <h2 className="mb-4">Our Products</h2>

              <div className="row g-3">
                {products.map((product) => (
                  <div className="col-md-3" key={product.id}>
                    <motion.div
                      className="card p-3 h-100 shadow-sm"
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { y: -5 }
                      }
                    >
                      <h5>{product.name}</h5>
                      <p>₹{product.price}</p>

                      <motion.button
                        className={`btn ${
                          added === product.id
                            ? "btn-success"
                            : "btn-primary"
                        }`}
                        whileTap={
                          shouldReduceMotion
                            ? {}
                            : { scale: 0.9 }
                        }
                        onClick={() => addToCart(product)}
                      >
                        {added === product.id
                          ? "✓ Added!"
                          : "Add to Cart"}
                      </motion.button>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
              style={{ zIndex: 1040 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
              onClick={() => setShowCart(false)}
            />

            <motion.div
              className="position-fixed top-0 end-0 bg-white shadow p-4 h-100"
              style={{
                width: 350,
                maxWidth: "90vw",
                zIndex: 1050,
              }}
              initial={{
                x: shouldReduceMotion ? 0 : "100%",
              }}
              animate={{ x: 0 }}
              exit={{
                x: shouldReduceMotion ? 0 : "100%",
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
            >
              <div className="d-flex justify-content-between">
                <h4>Your Cart</h4>

                <button
                  className="btn-close"
                  onClick={() => setShowCart(false)}
                />
              </div>

              <hr />

              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex justify-content-between border-bottom py-2"
                  >
                    <span>{item.name}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))
              )}

              <h5 className="mt-4">
                Total: ₹
                {cart.reduce(
                  (total, item) => total + item.price,
                  0
                )}
              </h5>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
