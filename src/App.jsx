import { useState } from "react";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import products from "./data/products";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  const currentProducts = products.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="app">
      <h1 className="title">React Pagination Project</h1>

      <ProductList products={currentProducts} />

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;