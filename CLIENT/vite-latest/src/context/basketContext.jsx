import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

 const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useLocalStorage("basket",[]);

  function addBasket(item) {
    const index = basket.findIndex((x) => x._id === item._id);
    if (index !== -1) {
      const newBasket = [...basket];
      newBasket[index].count++;
      setBasket(newBasket);
    } else {
      setBasket([...basket, { ...item, count: 1 }]);
    }
  }

  function decBasket(item) {
    const index = basket.findIndex((x) => x._id === item._id);
    if (index !== -1 && basket[index].count > 1) {
      const newBasket = [...basket];
      newBasket[index].count--;
      setBasket(newBasket);
    }
  }
  function removeBasket(item) {
    setBasket(basket.filter((x) => x._id !== item._id));
  }

  return (
    <BasketContext.Provider
      value={{ basket, addBasket, decBasket, removeBasket }}
    >
      {children}
    </BasketContext.Provider>
  );
};
export default BasketContext
