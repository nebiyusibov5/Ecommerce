import { useEffect, useState } from "react";

const useLocalStorage = (key, initial) => {
  const [data, setData] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item === null || item === "undefined") {
        return initial;
      }
      return JSON.parse(item);
    } catch (error) {
      console.error(`localStorage-dən "${key}" oxunarkən xəta:`, error);
      return initial;
    }
  });

  useEffect(() => {
    try {
      if (data === undefined) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(data));
      }
    } catch (error) {
      console.error(`localStorage-ə "${key}" yazılarkən xəta:`, error);
    }
  }, [key, data]);

  return [data, setData];
};

export default useLocalStorage;