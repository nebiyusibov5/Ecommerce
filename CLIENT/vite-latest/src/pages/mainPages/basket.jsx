import { useContext } from "react";
import BasketContext from "../../context/basketContext";
import UseLocalStorage from "../../hooks/useLocalStorage";

function basket() {
  const { basket, addBasket, decBasket, removeBasket } =useContext(BasketContext);
  return (
  <div>
    {basket.map((item)=>
    <div style={{border:"1px solid black", width:"220px",margin:"10px"}}>
      <img src={item.image} alt="" style={{width:"200px", height:"200px"}} />
      <h2>mehsul:{item.title}</h2>
      <h3>mehsul barede: {item.description}</h3>
      <h4>qiymet:{item.price}</h4>
      <h5>say:{item.count}</h5>
      <button style={{marginLeft:"10px"}} onClick={()=>addBasket(item)}>artir</button>
      <button style={{marginLeft:"10px"}} onClick={()=>decBasket(item)}>azalt</button>
      <button style={{marginLeft:"10px"}} onClick={()=>removeBasket(item)}>sil</button>
    </div>
    )}
  </div>
)}

export default basket;
