import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { ItemDetailContainer } from "../ItemDetailContainer/ItemDetailContainer";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  //useEffect(() => {
  //SIMULACION DE UNA LLAMADA A API
  // fetch("https://fakestoreapi.com/products")
  //  .then((res) => res.json())
  //.then((data) => setProducts(data))
  //.catch((error) => console.log(error))
  //   .finally(() => {
  //      setLoading(false);
  //   });
  // }, []);

  useEffect(() => {
    setLoading(true);

    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log("Hubo un error:", error))
      .finally(() => setLoading(false));
  }, []);

  //console.log(products);

  //SOLO ES PARA EL EJEMPLO PRACTICO PORQUE AUN NOS FALTAN TEMAS POR VER: NO ES LA MANERA CORRECTA
  // const arrayProducts = [
  //  { id: 0, name: "Producto 1", description: "Descripcion 1", price: 123 },
  //   { id: 1, name: "Producto 2", description: "Descripcion 2", price: 456 },
  //   { id: 2, name: "Producto 3", description: "Descripcion 3", price: 789 },
  // ];

  //SIMULACION PROVISORIA DE TRAER PRODUCTOS
  // const getProducts = () => {
  //  setProducts(arrayProducts);
  // };

  // const clearProducts = () => {
  //   setProducts([]);
  // };

  if (loading) return <p>Cargando...</p>;
  return (
    <section>
      {/**<h1>Componente ItemListContainer</h1>
      <p>Este componente a futuro tendrá lógica y conexión a API</p>

      <button onClick={getProducts}>Traer productos</button>
      <button onClick={clearProducts}>Vaciar productos</button>*/}

      <ItemList products={products} />
    </section>
  );
};
