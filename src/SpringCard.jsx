
import { useSpring, animated } from "@react-spring/web";

export default function SpringCard() {
  const [{ x, y }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    config: {
      tension: 180,
      friction: 12,
    },
  }));

  const handleMove = (event) => {
    if (event.buttons === 1) {
      api.start({
        x: event.clientX - window.innerWidth / 2,
        y: event.clientY - window.innerHeight / 2,
        immediate: true,
      });
    }
  };

  const handleRelease = () => {
    api.start({
      x: 0,
      y: 0,
      immediate: false,
    });
  };

  return (
    <div
      className="container py-5 text-center"
      onPointerMove={handleMove}
      onPointerUp={handleRelease}
      onPointerLeave={handleRelease}
    >
      <h2>2. React Spring</h2>
      <p>Drag the card and release it to spring back.</p>

      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: 350 }}
      >
        <animated.div
          className="card shadow p-4"
          style={{
            width: 250,
            height: 180,
            x,
            y,
            cursor: "grab",
            touchAction: "none",
          }}
        >
          <h4>Drag Me!</h4>
          <p>Release to spring back.</p>
          <h2>🖐️</h2>
        </animated.div>
      </div>
    </div>
  );
}
