import { connectDB } from "@/lib/mongoose";
import Watch from "@/models/Watch";

// GET all watches
export async function GET() {
  await connectDB();
  const watches = await Watch.find();
  return Response.json(watches);
}

// POST new watch
export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const watch = await Watch.create(body);
  return Response.json(watch);
}
