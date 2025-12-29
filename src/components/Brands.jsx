import React, { useState } from "react";
import { Edit2, Trash2, PlusCircle } from "lucide-react";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newBrand, setNewBrand] = useState({ title: "", image: null });
  const [newCategory, setNewCategory] = useState({ title: "", image: null });

  // handle brand upload
  const handleBrandUpload = () => {
    if (!newBrand.title || !newBrand.image) return alert("Please add brand title and image!");
    setBrands([...brands, newBrand]);
    setNewBrand({ title: "", image: null });
  };

  const handleBrandDelete = (index) => {
    const updated = brands.filter((_, i) => i !== index);
    setBrands(updated);
  };

  const handleBrandEdit = (index, updatedBrand) => {
    const updated = [...brands];
    updated[index] = updatedBrand;
    setBrands(updated);
  };

  // handle category upload
  const handleCategoryUpload = () => {
    if (!newCategory.title || !newCategory.image) return alert("Please add category title and image!");
    setCategories([...categories, newCategory]);
    setNewCategory({ title: "", image: null });
  };

  const handleCategoryDelete = (index) => {
    const updated = categories.filter((_, i) => i !== index);
    setCategories(updated);
  };

  const handleCategoryEdit = (index, updatedCategory) => {
    const updated = [...categories];
    updated[index] = updatedCategory;
    setCategories(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-10 py-8">
      {/* Brand Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-10 border border-emerald-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-emerald-700">Brands</h2>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              placeholder="Enter Brand Name"
              value={newBrand.title}
              onChange={(e) => setNewBrand({ ...newBrand, title: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.svg,.ico"
              onChange={(e) => setNewBrand({ ...newBrand, image: e.target.files[0] })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
            <button
              onClick={handleBrandUpload}
              className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
            >
              <PlusCircle size={18} />
              Add Brand
            </button>
          </div>
        </div>

        {/* Brand List */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-emerald-100 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition"
            >
              {brand.image && (
                <img
                  src={URL.createObjectURL(brand.image)}
                  alt={brand.title}
                  className="h-20 w-20 object-contain mx-auto mb-3"
                />
              )}
              <p className="text-lg font-medium text-gray-700 mb-2">{brand.title}</p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    const title = prompt("Edit brand title:", brand.title);
                    if (title) handleBrandEdit(index, { ...brand, title });
                  }}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleBrandDelete(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-emerald-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-emerald-700">Categories</h2>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              placeholder="Enter Category Name"
              value={newCategory.title}
              onChange={(e) => setNewCategory({ ...newCategory, title: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <input
              type="file"
              accept=".ico,.svg,.png"
              onChange={(e) => setNewCategory({ ...newCategory, image: e.target.files[0] })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
            <button
              onClick={handleCategoryUpload}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              <PlusCircle size={18} />
              Add Category
            </button>
          </div>
        </div>

        {/* Category List */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-blue-100 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition"
            >
              {category.image && (
                <img
                  src={URL.createObjectURL(category.image)}
                  alt={category.title}
                  className="h-16 w-16 object-contain mx-auto mb-3"
                />
              )}
              <p className="text-lg font-medium text-gray-700 mb-2">{category.title}</p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    const title = prompt("Edit category title:", category.title);
                    if (title) handleCategoryEdit(index, { ...category, title });
                  }}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleCategoryDelete(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
