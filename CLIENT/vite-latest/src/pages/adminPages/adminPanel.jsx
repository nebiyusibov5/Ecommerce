import UseFetchProduct from "../../hooks/useFetchProduct";
import { Link } from "react-router-dom";
const adminPanel = () => {
  const {
    product,
    loading,
    deleteProduct,
  } = UseFetchProduct();
  if (loading) return <h2>yüklənir...</h2>;
  return (
    <main>
      <section>
        <table border={"1px"}>
          <thead>
            <tr>
              <th>name</th>
              <th>description</th>
              <th>price</th>
              <th>image</th>
              <th>edit</th>
              <th>delete</th>
            </tr>
          </thead>
          <tbody>
            {product.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.price}</td>
                <td><img src={item.image} width={"50px"} height={"50px"} style={{objectFit:"cover",borderRadius:"6px"}} alt="" /></td>
                <td><Link to={`/adminpanel/edit/${item._id}`}>edit</Link></td>
                <td>
                  <button onClick={() => deleteProduct(item._id)}>
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default adminPanel;
