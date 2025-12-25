import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

// ✅ GET - Fetch all products
export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";

  const query = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (brand) {
    query.brand = brand;
  }

  try {
    const products = await Product.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
function extractPublicId(url) {
  try {
    const parts = url.split("/"); // split URL into parts
    const file = parts[parts.length - 1]; // get last part → "omyjzmf68g17b3ejikgi.jpg"
    const publicId = file.split(".")[0]; // remove ".jpg"
    return publicId; // e.g. "omyjzmf68g17b3ejikgi"
  } catch {
    return "";
  }
}


// ✅ POST - Add new product
export async function POST(req) {
  
  await dbConnect();

  try {
    const body = await req.json();
    console.log("📥 POST Request Body:", body);

    // Validate required fields
    if (!body.name || !body.price) {
      return NextResponse.json({ success: false, error: "Name and price are required" });
    }

    // Generate slug if missing
    let slug = body.slug;
    if (!slug && body.name) {
      slug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    }

    // Ensure unique slug
    let uniqueSlug = slug;
    let counter = 1;
    while (await Product.findOne({ slug: uniqueSlug })) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }

    // Create product with Cloudinary images
    const productData = {
      name: body.name,
      slug: uniqueSlug,
      price: parseFloat(body.price) || 0,
      description: body.description || "",
      category: body.category || "",
      brand: body.brand || "",
    countInStock: Number(body.countInStock) ?? 0,

images:
  body.images && Array.isArray(body.images)
    ? body.images.map((img) =>
        typeof img === "string"
          ? { url: img, publicId: extractPublicId(img) }
          : img
      )
    : body.image
    ? [{ url: body.image, publicId: extractPublicId(body.image) }]
    : existingProduct.images,


 // ✅ Save Cloudinary links
    };

    console.log("💾 Saving product:", productData);

    const newProduct = await Product.create(productData);
    console.log("✅ Product created successfully");

    return NextResponse.json({ success: true, data: newProduct });
  } catch (error) {
    console.error("❌ POST Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}

// ✅ PUT - Update existing product
export async function PUT(req) {
  await dbConnect();

  try {
    const body = await req.json();
    console.log("📥 PUT Request Body:", body);

    // Validate required fields
    if (!body.id) {
      return NextResponse.json({ success: false, error: "Product ID is required" });
    }

    // Check if product exists
    const existingProduct = await Product.findById(body.id);
    if (!existingProduct) {
      return NextResponse.json({ success: false, error: "Product not found" });
    }

    // Generate slug if name changed
    let updatedSlug = body.slug;
    if (!updatedSlug && body.name) {
      updatedSlug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    }

    // Ensure slug uniqueness
    const slugExists = await Product.findOne({
      slug: updatedSlug,
      _id: { $ne: body.id },
    });

    if (slugExists) {
      updatedSlug = `${updatedSlug}-${Date.now()}`;
    }

    // Update data with proper types
    const updateData = {
      name: body.name || existingProduct.name,
      slug: updatedSlug,
      price: parseFloat(body.price) || existingProduct.price,
      description: body.description || existingProduct.description,
      category: body.category || existingProduct.category,
      brand: body.brand || existingProduct.brand,
      countInStock: parseInt(body.countInStock) || existingProduct.countInStock,
      image: body.image || existingProduct.image, // Make sure image is included
    };

    console.log("🔄 Updating product with:", updateData);

    const updatedProduct = await Product.findByIdAndUpdate(
      body.id,
      updateData,
      { new: true, runValidators: true }
    );

    console.log("✅ Product updated successfully");

    return NextResponse.json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("❌ PUT Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}

// ✅ DELETE - Remove product by ID
export async function DELETE(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, error: "Product ID is required" });
  }

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return NextResponse.json({ success: false, error: "Product not found" });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ DELETE Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}