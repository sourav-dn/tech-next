import { connectDB } from "../../../lib/mongodb";
import Product from "../../component/Product";

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().lean();
    return new Response(JSON.stringify(products), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to fetch products" }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, description, price, image } = body;

    if (!name || !description || !price) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    const product = await Product.create({ name, description, price, image });

    return new Response(JSON.stringify(product), { status: 201 });
  } catch (err) {
    console.error("POST /api/products error:", err);
    return new Response(JSON.stringify({ error: "Failed to add product" }), { status: 500 });
  }
}