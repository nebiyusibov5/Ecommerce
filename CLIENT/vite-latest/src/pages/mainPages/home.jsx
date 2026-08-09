import "./home.scss";
import { useContext } from "react";
import BasketContext from "../../context/basketContext";
import WishlistConetext from "../../context/wishlistContext";
import UseFetchProduct from "../../hooks/useFetchProduct";
function Home() {
   const { basket, addBasket } = useContext(BasketContext);
   const { isExist, wishlist,AddWishlist } = useContext(WishlistConetext);
  const { product } = UseFetchProduct();
   
  const totalBasketCount = basket.reduce(
   (total, item) => total + item.count,
    0,)
  return (
    <main>
      <section className="card_section">
        <div className="section_container">
          <h2>Məhsullar</h2>
          <div className="card_container">
            {product.map((item) => (
              <div className="card" key={item._id}>
                <img src={item.image} />
                <h4>Məhsul:{item.title}</h4>
                <h5>Məhsul:{item.description}</h5>
                <h5>Qiymət:{item.price}</h5>
                <button onClick={()=>addBasket(item)}>Əlavə et</button>
                {
                  <i className={
                    isExist(item)?"fa-solid fa-heart":"fa-regular fa-heart"
                  }
                  onClick={()=>AddWishlist(item)}></i>
                }
              </div>
            ))} 
          </div>
          <p>Səbətə əlavə olunan məhsullar: {totalBasketCount}</p>
          <p>Bəyənilən məhsullar:{wishlist.length} </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
