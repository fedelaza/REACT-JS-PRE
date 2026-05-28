import { Count } from "../Count/Count";
import "./item.css";
//export function Item({ nombre, precio, stock }) {
//export const Item = ({ title, price, description, category, image }) => {
export const Item = ({
  name,
  price,
  description,
  category,
  image,
  children,
}) => {
  //return (
  //<div>
  //<h3>{nombre}</h3>
  //<p>Precio: ${precio}</p>
  //<button>Comprar</button>
  //</div>
  //);

  return (
    <article className="card">
      {/*<h3>{title}</h3>*/}
      <h3>{name}</h3>

      <p>${price}</p>
      <p>{description}</p>
      <p>{category}</p>
      <img src={image} alt={name} />
      {children}
    </article>
  );
};
