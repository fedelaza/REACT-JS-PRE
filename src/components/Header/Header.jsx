import { Link } from "react-router-dom";
import logo from "../../assets/react.svg";
import { Nav } from "../Nav/Nav";

import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        {/* <img src={logo} alt="logo react" />*/}
        <Link to="/">
          <img src={logo} alt="logo react" />
          <span>Tienda de mascotas</span>
        </Link>
      </div>
      <Nav />
    </header>
  );
};
