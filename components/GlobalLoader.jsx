import Lottie from "lottie-react";
import loaderAnimation from "../assets/loader.json";
import "./GlobalLoader.css";

const GlobalLoader = () => {
  return (
    <div className="loader-overlay">
      <Lottie
        animationData={loaderAnimation}
        loop
        style={{ width: 200, height: 200 }}
      />
    </div>
  );
};

export default GlobalLoader;
