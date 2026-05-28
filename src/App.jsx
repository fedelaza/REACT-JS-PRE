import "./App.css";
import { Header } from "./components/Header/Header";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { Footer } from "./components/Footer/Footer";
import { Count } from "./components/Count/Count";
import { Route, Routes } from "react-router-dom";

import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
//import { CartView } from "./components/Cart/CartView";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/products/:id" element={<ItemDetailContainer />} />
          <Route path="/carrito" element={<h1>Carrito</h1>} />
          {/* <h1>Tienda de mascotas</h1> 
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur,
            voluptas est perspiciatis inventore perferendis nemo odit natus
            minus accusantium? Obcaecati culpa atque officiis quibusdam deserunt
            inventore nemo esse aspernatur earum!
          </p>
          <ItemListContainer />*/}
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
