import { useEffect, useState } from "react";
import TypedJson from "./TypedJson";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL ?? "https://portfoliobackend-13e2.onrender.com";

const Krishna = ({ formatValue, onLoadingChange, onStatusChange, loadTime }) => {
  const [data, setData] = useState([]);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    onLoadingChange(true);
    onStatusChange(null);
    loadTime(null);
    const startTime = performance.now()
    axios
      .get(`${API_URL}/introData`, { signal: controller.signal })
      .then(({ data: introData, status, statusText }) => {
        onStatusChange({ code: status, text: statusText });
        if (!Array.isArray(introData)) {
          throw new Error("Intro data response must be an array");
        }
        setData(introData);
        const endTime = performance.now()

        loadTime((endTime - startTime).toFixed(2))
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setHasError(true);
          if (error.response) {
            onStatusChange({
              code: error.response.status,
              text: error.response.statusText,
            });
          } else if (error.request) {
            const message = ["ECONNABORTED", "ETIMEDOUT"].includes(error.code)
              ? "Request timed out"
              : "Server unavailable";
            onStatusChange({ code: null, text: message });
          } else {
            onStatusChange({ code: null, text: "Request could not be sent" });
          }
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) onLoadingChange(false);
      });

    return () => {
      controller.abort();
      onLoadingChange(false);
      onStatusChange(null);
    };
  }, [onLoadingChange, onStatusChange, loadTime]);

  if (hasError) {
    return <p className="text-rose-300">Unable to load profile details. Please try again later.</p>;
  }

  return <TypedJson entries={data} formatValue={formatValue} indentSize={4} />;
};

export default Krishna;
