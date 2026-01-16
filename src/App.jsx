import React, { useEffect, useState } from "react";
import "./App.css";
const App = () => {
  const [product, setProduct] = useState([]);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const fetchApi = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProduct(data.products);
      console.log(data);
    };

    fetchApi();
  }, []);
  const selectedpage = (selectedpage) => {
    if (selectedpage >= 1 && selectedpage <= product.length && selectedpage !== page) {
      setPage(selectedpage);
    }
  };
  return (
    <div>
      <div className="product">
        {product.slice(page * page - page, page * 10).map((prod, i) => (
          <span className="product__prod">
            <img src={prod.thumbnail} />
            <span className="prod_title">{prod.title}</span>{" "}
          </span>
        ))}
      </div>
      <div>
        {product.length > 0 && (
          <div className="page-sec">
            <span onClick={() => selectedpage(page - 1)}>◀</span>
            <span className="pagination">
              {[...Array(product.length / 10)].map((_, i) => {
                return (
                  <div
                    className="pagination-1"
                    key={i}
                    onClick={() => selectedpage(i + 1)}
                  >
                    {i + 1}
                  </div>
                );
              })}
            </span>
            <span onClick={() => selectedpage(page + 1)}>▶</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
