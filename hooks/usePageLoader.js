import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../redexx/loaderSlice";

const usePageLoader = (delay = 1000) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());

    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, delay);

    return () => clearTimeout(timer);
  }, [dispatch, delay]);
};

export default usePageLoader;
