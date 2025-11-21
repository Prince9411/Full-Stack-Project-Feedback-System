import React, { useState } from "react";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";

const App = () => {
  const [selectedProductId, setSelectedProductId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      {selectedProductId ? (
        <ProductDetail productId={selectedProductId} />
      ) : (
        <Products onSelect={setSelectedProductId} />
      )}
    </div>
  );
};

export default App;
