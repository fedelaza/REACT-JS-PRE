//export function ItemList({ productos }) {
//return (
//<div>
//{productos.map((prod) => (
//<Item key={prod.id} {...prod} />
// ))}
//</div>
// );
//}

import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
//import { Count } from "../Count/Count";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p>No hay productos</p>;
  }

  return (
    <div className="products-container">
      {products.map((product) => (
        <Link key={product.id} to={`/products/${product.id}`}>
          <Item {...product} />
        </Link>

        // <Item key={product.id} {...product}>
        // <Item key={product.id} {...product}>

        // <Item
        // key={product.id}
        //title={product.title}
        // name={product.name}
        // price={product.price}
        //description={product.description}
        //category={product.category}
        //image={product.image}
        ///>
      ))}
    </div>
  );
};
