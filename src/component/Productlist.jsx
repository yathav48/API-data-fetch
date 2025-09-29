
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addtocart } from "../contexts/Action";

export default function Productlist() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const handleAddToCart = (product) => {
    dispatch(addtocart(product));
  };

  return (
    <div>
      <h2>Product List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {currentProducts.map((prod) => (
          <li key={prod.id} style={{ marginBottom: 20 }}>
            <strong>{prod.title}</strong> - ${prod.price}
            <br />
            <button onClick={() => handleAddToCart(prod)}>Add to Cart</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>Page {currentPage}</span>

        <button
          onClick={() =>
            setCurrentPage((prev) =>
              indexOfLastProduct < products.length ? prev + 1 : prev
            )
          }
          disabled={indexOfLastProduct >= products.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}
