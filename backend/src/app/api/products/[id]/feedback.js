import { products } from "../data";
import { corsHeaders } from "../../cors";

export async function POST(req, context) {
  const { id } = await context.params;   

  const { feedback } = await req.json();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return new Response(JSON.stringify({ message: "Product not found" }), {
      status: 404,
      headers: corsHeaders(),
    });
  }

  product.feedback.push(feedback);

  return new Response(JSON.stringify({ message: "Feedback added", product }), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(),
    },
  });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(),
  });
}
