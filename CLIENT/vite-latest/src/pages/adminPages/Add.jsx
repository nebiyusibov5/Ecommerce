import { Formik, Field, Form } from 'formik';
import UseFetchProduct from '../../hooks/useFetchProduct';

  const Add = () => {
  const { postProduct}=UseFetchProduct();
  return(
    <div >
    <h1>mehsul elave et</h1>
    <Formik
      initialValues={{
        title: '',
        description: '',
        price:'',
        image: '',
      }}
      onSubmit={async (values,{resetForm}) => {
        await postProduct(values),
        resetForm();
        alert("mehsul elave olundu!")
      }}
    >
      <Form>
        <label htmlFor="title"> mehsul adı</label>
        <Field id="title" name="title" placeholder="mehsul adı" />

        <label htmlFor="description">açıqlama</label>
        <Field id="description" name="description" placeholder="açıqlama daxil edin" />

        <label htmlFor="price">qiymət</label>
        <Field id="price" name="price" placeholder="qiymət yazın" />

        <label htmlFor="image">şəkil url-i</label>
        <Field
          id="image"
          name="image"
          placeholder="https://..."
          type="url"
        />
        <button type="submit">əlavə et</button>
      </Form>
    </Formik>
  </div>
  )
 };

export default Add

