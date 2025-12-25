'use client';

import { useState } from 'react';
import CloudinaryUpload from '@/components/shared/CloudinaryUpload';

export default function ProductForm({ product, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    originalPrice: product?.originalPrice || '',
    category: product?.category || 'Luxury',
    brand: product?.brand || 'Rolex',
    images: product?.images || [],
    features: product?.features || [''],
    specifications: product?.specifications || {
      movement: '',
      caseMaterial: '',
      bandMaterial: '',
      waterResistance: '',
      diameter: ''
    },
    stockQuantity: product?.stockQuantity || 0,
    isFeatured: product?.isFeatured || false,
    inStock: product?.inStock !== undefined ? product.inStock : true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSpecChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      specifications: {
        ...prev.specifications,
        [name]: value
      }
    }));
  };

  const handleImagesUpload = (uploadedImages) => {
    setFormData(prev => ({
      ...prev,
      images: uploadedImages
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayField = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayField = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (formData.images.length === 0) {
      alert('Please upload at least one product image');
      return;
    }

    const submitData = {
      ...formData,
      features: formData.features.filter(feature => feature.trim() !== ''),
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      stockQuantity: parseInt(formData.stockQuantity)
    };

    onSubmit(submitData);
  };

  const categories = ['Luxury', 'Sports', 'Dress', 'Smartwatch', 'Vintage', 'Pocket', 'Diving', 'Chronograph'];
  const brands = ['Rolex', 'Omega', 'Tag Heuer', 'Seiko', 'Casio', 'Fossil', 'Apple', 'Samsung', 'Patek Philippe', 'Audemars Piguet', 'Breitling', 'Tudor', 'IWC', 'Panerai', 'Hublot', 'Cartier'];

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Product Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Brand *</label>
          <select
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          >
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Price ($) *</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Original Price ($)</label>
          <input
            type="number"
            step="0.01"
            name="originalPrice"
            value={formData.originalPrice}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Stock Quantity *</label>
          <input
            type="number"
            name="stockQuantity"
            value={formData.stockQuantity}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
        />
      </div>

      {/* Cloudinary Image Upload */}
      <CloudinaryUpload
        onImagesUpload={handleImagesUpload}
        existingImages={formData.images}
      />

      {/* Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Movement</label>
          <input
            type="text"
            name="movement"
            value={formData.specifications.movement}
            onChange={handleSpecChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Case Material</label>
          <input
            type="text"
            name="caseMaterial"
            value={formData.specifications.caseMaterial}
            onChange={handleSpecChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Band Material</label>
          <input
            type="text"
            name="bandMaterial"
            value={formData.specifications.bandMaterial}
            onChange={handleSpecChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Water Resistance</label>
          <input
            type="text"
            name="waterResistance"
            value={formData.specifications.waterResistance}
            onChange={handleSpecChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Diameter</label>
          <input
            type="text"
            name="diameter"
            value={formData.specifications.diameter}
            onChange={handleSpecChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
          />
        </div>
      </div>

      {/* Features */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Features</label>
        {formData.features.map((feature, index) => (
          <div key={index} className="flex gap-2 mt-2">
            <input
              type="text"
              value={feature}
              onChange={(e) => handleArrayChange('features', index, e.target.value)}
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
              placeholder="Feature description"
            />
            <button
              type="button"
              onClick={() => removeArrayField('features', index)}
              className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addArrayField('features')}
          className="mt-2 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Add Feature
        </button>
      </div>

      {/* Checkboxes */}
      <div className="flex space-x-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="inStock"
            checked={formData.inStock}
            onChange={handleChange}
            className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
          />
          <span className="ml-2 text-sm text-gray-700">In Stock</span>
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
            className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
          />
          <span className="ml-2 text-sm text-gray-700">Featured Product</span>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-4 pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
        >
          {product ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}