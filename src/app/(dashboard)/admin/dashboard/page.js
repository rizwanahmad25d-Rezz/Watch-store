"use client";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);

  // Check if user is already authenticated on component mount
  useEffect(() => {
    const authStatus = localStorage.getItem("adminAuthenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // 🔒 Replace 'your-admin-password-123' with your actual secure password
    if (password === "your-admin-password-123") {
      setIsAuthenticated(true);
      localStorage.setItem("adminAuthenticated", "true");
    } else {
      alert("❌ Invalid password!");
      setPassword("");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    localStorage.removeItem("adminAuthenticated");
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md w-96">
          <h1 className="text-2xl font-bold mb-6 text-center">🔒 Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter admin password"
                required
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Your existing dashboard component
  return <AdminContent onLogout={handleLogout} />;
}

// Move your existing dashboard logic to this component
function AdminContent({ onLogout }) {
  // Move ALL your existing state and functions here from the original component
  const [form, setForm] = useState({
    name: "",
    slug: "",
    price: "",
    description: "",
    category: "",
    brand: "",
    countInStock: "",
  });

  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");

  // Generate slug
  const generateSlug = (name) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

  // Fetch products
  const fetchProducts = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (search) queryParams.append("search", search);
      if (categoryFilter) queryParams.append("category", categoryFilter);
      if (brandFilter) queryParams.append("brand", brandFilter);

      const res = await fetch(`/api/products?${queryParams}`);
      const data = await res.json();

      if (data.success) {
        setProducts(data.data);
        console.log("📦 Products loaded:", data.data.length);
      }
    } catch (error) {
      console.error("❌ Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, categoryFilter, brandFilter]);

  // Upload image to Cloudinary
  const handleUpload = async () => {
    if (!file) {
      alert("⚠️ Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ml_default");
    formData.append("cloud_name", "dh9upbahs");

    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dh9upbahs/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (result.secure_url) {
      setImageUrl(result.secure_url);
      alert("✅ Image uploaded successfully!");
    } else {
      alert("❌ Image upload failed!");
    }
  };

  // Submit form (ADD or UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!form.name || !form.price) {
        alert("⚠️ Please fill in product name and price!");
        return;
      }

      if (!imageUrl) {
        alert("⚠️ Please upload a product image!");
        return;
      }

      // ✅ Make sure numeric fields are numbers
      const productData = {
        name: form.name,
        slug: form.slug || generateSlug(form.name),
        price: parseFloat(form.price) || 0,
        description: form.description,
        category: form.category,
        brand: form.brand,
        countInStock: Number(form.countInStock) || 0,
        image: imageUrl,
      };

      if (editingId) {
        productData.id = editingId;
      }

      console.log("📤 Sending product data:", productData);

      const method = editingId ? "PUT" : "POST";
      const response = await fetch("/api/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      const result = await response.json();

      if (result.success) {
        alert(`✅ Product ${editingId ? "updated" : "added"} successfully!`);
        setForm({
          name: "",
          slug: "",
          price: "",
          description: "",
          category: "",
          brand: "",
          countInStock: "",
        });
        setFile(null);
        setImageUrl("");
        setEditingId(null);
        fetchProducts();
      } else {
        alert(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      console.error("❌ Submission error:", error);
      alert("❌ Failed to save product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      slug: product.slug,
      price: product.price?.toString() || "",
      description: product.description || "",
      category: product.category || "",
      brand: product.brand || "",
      countInStock:
        product.countInStock?.toString() ||
        product.stockQuantity?.toString() ||
        "",
    });
    setImageUrl(product.image || product.images?.[0]?.url || "");
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        alert("🗑️ Product deleted successfully!");
        fetchProducts();
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (err) {
      alert("❌ Delete failed: " + err.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      name: "",
      slug: "",
      price: "",
      description: "",
      category: "",
      brand: "",
      countInStock: "",
    });
    setImageUrl("");
    setFile(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🛠️ Admin Dashboard</h1>
        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-medium"
        >
          🚪 Logout
        </button>
      </div>

      {/* Product Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "✏️ Edit Product" : "➕ Add New Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name & Slug */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Product Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                    slug: generateSlug(e.target.value),
                  })
                }
                className="w-full p-2 border rounded"
                placeholder="Enter product name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Slug</label>
              <input
                type="text"
                value={form.slug}
                readOnly
                className="w-full p-2 border rounded bg-gray-100"
              />
            </div>
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Price *</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full p-2 border rounded"
                placeholder="0.00"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Stock
              </label>
              <input
                type="number"
                value={form.countInStock}
                onChange={(e) =>
                  setForm({ ...form, countInStock: Number(e.target.value) })
                }
                className="w-full p-2 border rounded"
                placeholder="0"
                min="0"
                required
              />
            </div>
          </div>

          {/* Category & Brand */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full p-2 border rounded"
                placeholder="e.g. Electronics"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Brand</label>
              <input
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full p-2 border rounded"
                placeholder="e.g. Apple"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full p-2 border rounded"
              rows="3"
            />
          </div>

          {/* Image upload */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Image *
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="p-2 border rounded"
              />
              <button
                type="button"
                onClick={handleUpload}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Upload
              </button>
            </div>

            {imageUrl && (
              <div className="mt-2">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-24 h-24 object-cover border rounded"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 font-medium"
          >
            {loading ? "Saving..." : editingId ? "Update Product" : "Save Product"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="ml-2 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 font-medium"
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Product List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          All Products ({products.length})
        </h2>

        {products.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border p-3">Image</th>
                  <th className="border p-3">Name</th>
                  <th className="border p-3">Price</th>
                  <th className="border p-3">Category</th>
                  <th className="border p-3">Brand</th>
                  <th className="border p-3">Stock</th>
                  <th className="border p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const image =
                    product.image || product.images?.[0]?.url || "";
                  const stock = Number(product.countInStock) || 0;

                  return (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="border p-3 text-center">
                        {image ? (
                          <img
                            src={image}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded mx-auto"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded">
                            <span className="text-xs text-gray-500">No Image</span>
                          </div>
                        )}
                      </td>
                      <td className="border p-3 font-medium">{product.name}</td>
                      <td className="border p-3">${product.price}</td>
                      <td className="border p-3">{product.category || "-"}</td>
                      <td className="border p-3">{product.brand || "-"}</td>
                      <td className="border p-3 text-center">
                        {stock > 0 ? (
                          <span className="text-green-600 font-medium">{stock}</span>
                        ) : (
                          <span className="text-red-600 font-semibold">
                            Out of Stock
                          </span>
                        )}
                      </td>
                      <td className="border p-3 text-center">
                        <div className="flex justify-center space-x-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}