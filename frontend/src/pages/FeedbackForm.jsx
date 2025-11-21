import React, { useState } from "react";

const FeedbackForm = ({ productId, onSubmit }) => {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback) return;
    onSubmit(productId, feedback);
    setFeedback("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col mt-4">
      <textarea
        className="border p-2 rounded mb-2 w-full"
        placeholder="Write your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
};

export default FeedbackForm;
