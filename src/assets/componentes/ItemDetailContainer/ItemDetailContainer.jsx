import { useEffect, useState } from "react";
import getProductos from "../data/productos";
import ItemDetail from "../ItemDetail/ItemDetail";
import { useParams } from "react-router-dom";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    getProductos().then((data) => {
      const dataProduct = data.find((product) => product.id === parseInt(id));
      setProduct(dataProduct);
    });
  }, [id]);

  if (!product) {
    return <p>Cargando producto...</p>;
  }

  return (
    <div>
      <ItemDetail product={product} />
    </div>
  );
};

export default ItemDetailContainer;