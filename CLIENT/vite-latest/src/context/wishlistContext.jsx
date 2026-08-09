import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
const WishlistConetext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useLocalStorage("wishlist",[]);

  function AddWishlist(item) {
    const index = wishlist.findIndex((x) => x._id === item._id);
    if (index !== -1) {
      setWishlist(wishlist.filter((x) => x._id !== item._id));
    } else {
      setWishlist([...wishlist, item]);
    }
  }
  function isExist(item) {
    return wishlist.find((x) => x._id === item._id);
  }

  return (
    <WishlistConetext.Provider value={{wishlist,AddWishlist,isExist}}>
        {children}
    </WishlistConetext.Provider>
  );
};
export default WishlistConetext;
