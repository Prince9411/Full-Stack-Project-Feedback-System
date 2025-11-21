import { products } from "../data";
import { corsHeaders } from "../../cors";

export async function GET(req, context) {
  const { id } = await context.params;  

  const product = products.find((p) => p.id === id);

  if (!product) {
    return new Response(JSON.stringify({ message: "Product not found" }), {
      status: 404,
      headers: corsHeaders(),
    });
  }

  return new Response(JSON.stringify(product), {
    status: 200,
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
