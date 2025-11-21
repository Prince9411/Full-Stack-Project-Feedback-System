import React, { useEffect, useState } from "react";
import FeedbackForm from "./FeedbackForm.jsx";

const ProductDetail = ({ productId }) => {
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/products/${productId}`);
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const handleFeedbackSubmit = async (id, feedback) => {
    try {
      await fetch(`http://localhost:3000/api/products/${id}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedback }),
      });
      fetchProduct();
    } catch (err) {
      console.error("Error submitting feedback:", err);
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.description}</p>

      <h2 className="text-2xl font-semibold mb-2">Feedback</h2>
      {product.feedback.length > 0 ? (
        product.feedback.map((f, i) => (
          <p key={i} className="border-b py-1">{f}</p>
        ))
      ) : (
        <p>No feedback yet</p>
      )}

      <FeedbackForm productId={product.id} onSubmit={handleFeedbackSubmit} />
    </div>
  );
};

export default ProductDetail;
