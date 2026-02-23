import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=30")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <>
      {/* 🎥 Background Video */}
      <video autoPlay muted loop className="bg-video">
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      <div className="content">
        <h2>Filtered Product Table (Price ≥ 10)</h2>

        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price </th>
                <th>Rating</th>
                <th>Return Policy</th>
                <th>Shipping Information</th>
                <th>Thumbnail</th>
              </tr>
            </thead>

            <tbody>
              {products
                .filter((prod) => prod.price >= 10)
                .map((prod) => (
                  <tr key={prod.id}>
                    <td>{prod.id}</td>
                    <td>{prod.title}</td>
                    <td>{prod.brand || "No Brand"}</td>
                    <td>{prod.category}</td>
                    <td>{prod.price}</td>
                    <td>⭐ {prod.rating}</td>
                    <td>{prod.returnPolicy}</td>
                    <td>{prod.shippingInformation}</td>
                    <td>
                      <a
                        href={prod.thumbnail}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={prod.thumbnail}
                          alt={prod.title}
                          width="50"
                          style={{ cursor: "pointer" }}
                        />
                      </a>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;