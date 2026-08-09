import  { useEffect, useState } from 'react';
import { Formik, Field, Form } from 'formik';
import { useParams, useNavigate } from 'react-router-dom';
import UseFetchProduct from '../../hooks/useFetchProduct';

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { putProduct } = UseFetchProduct();
  const [productData, setProductData] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProductData(data));
  }, [id]);

  if (!productData) return <h2>Yüklənir...</h2>;

  return (
    <Formik
      enableReinitialize
      initialValues={{
        title: productData.title || '',
        description: productData.description || '',
        price: productData.price || '',
        image: productData.image || '',
      }}
      onSubmit={async (values) => {
        await putProduct(id, values);
        navigate('/adminpanel')
      }}
    >
      <Form>
        <label htmlFor="title">Məhsul adı</label>
        <Field name="title" type="text" />

        <label htmlFor="description">Açıqlama</label>
        <Field name="description" type="text" />

        <label htmlFor="price">Qiymət</label>
        <Field name="price" type="number" />

        <label htmlFor="image">Şəkil URL</label>
        <Field name="image" type="text" />

        <button type="submit">Yenilə</button>
      </Form>
    </Formik>
  );
};

export default Edit;