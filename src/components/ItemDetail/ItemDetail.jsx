import { Item } from "../Item/Item";

import { useParams } from "react-router-dom";

export const ItemDetail = ({ item }) => {
  return (
    <Item {...item}>
      <button className="btn btn-primary">Agregar al carrito</button>
    </Item>
  );
};
