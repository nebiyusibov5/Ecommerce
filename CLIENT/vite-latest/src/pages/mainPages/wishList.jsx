import { useContext } from "react";
import WishlistConetext from "../../context/wishlistContext";
const WishList = () => {
  const { wishlist } = useContext(WishlistConetext);
  return (
    <div>
      {wishlist.map((item) => (
        <div key={item._id} style={{border:"1px solid black", width:"220px",margin:"10px"}}>
          <img
            src={item.image}
            alt=""
            style={{ width: "200px", height: "200px" }}
          />
          <h4>mehsul adi:{item.title}</h4>
          <h5>aciqlama:{item.description}</h5>
          <h5>aciqlama:{item.price}</h5>
        </div>
      ))}
    </div>
  );
};

export default WishList;
