import { MotionConfig } from "framer-motion";
import Router from "./router/routes";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router />
    </MotionConfig>
  );
}

export default App;
