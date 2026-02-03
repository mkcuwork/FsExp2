import { useParams } from "react-router-dom";

function Product() {
  const params = useParams();

  return <h2>Product ID: {params.id}</h2>;
}

export default Product;
