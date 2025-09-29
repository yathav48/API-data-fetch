import { Routes, Route } from "react-router-dom";
import Header from './component/Header';
import Productlist from './component/Productlist';
import Cart from './component/Cart';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Productlist />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;