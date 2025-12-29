import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, UploadCloud, Edit2, Trash2, ImageIcon } from "lucide-react";

export default function Home() {
  const [showUpload, setShowUpload] = useState(false);
  const [file, setFile] = useState(null);
  const [banners, setBanners] = useState([
    { id: 1, title: "Homepage Hero", color: "from-blue-100 to-blue-200" },
    { id: 2, title: "Festival Promo", color: "from-green-100 to-green-200" },
    { id: 3, title: "New Arrivals", color: "from-sky-100 to-sky-200" },
    { id: 4, title: "Season Offer", color: "from-cyan-100 to-cyan-200" },
  ]);
  const [editBannerId, setEditBannerId] = useState(null);
  const [editFile, setEditFile] = useState(null);

  function handleUpload() {
    if (!file) return alert("Please choose an image to upload");

    const newBanner = {
      id: Date.now(),
      title: `Banner ${banners.length + 1}`,
      image: URL.createObjectURL(file),
      color: "from-gray-100 to-gray-200",
    };

    setBanners([...banners, newBanner]);
    setFile(null);
    setShowUpload(false);
  }

  function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    setBanners(banners.filter((b) => b.id !== id));
  }

  function handleEdit(id) {
    setEditBannerId(id);
  }

  function handleEditUpload(id) {
    if (!editFile) return alert("Please choose an image to upload");

    setBanners(
      banners.map((b) =>
        b.id === id ? { ...b, image: URL.createObjectURL(editFile) } : b
      )
    );

    setEditBannerId(null);
    setEditFile(null);
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Top Navbar */}
      <div className="w-full border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-white shadow-sm">
              <img
                src="/src/assets/g2.png"
                alt="Kisan Admin Logo"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Banner Manager</h1>
              <p className="text-sm text-gray-500">KisanOne Home Page</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowUpload((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusCircle size={18} />
              <span className="text-sm font-medium">Add Banner</span>
            </button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Upload Panel */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: showUpload ? 1 : 0, y: showUpload ? 0 : -10 }}
          transition={{ duration: 0.18 }}
          className={`${showUpload ? "block" : "hidden"} bg-white border border-gray-100 rounded-lg shadow px-5 py-5 mb-8`}
        >
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-md bg-gray-50 flex items-center justify-center border border-dashed">
              <ImageIcon size={28} className="text-gray-400" />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Upload Banner Image</label>
              <div className="mt-2 flex gap-3">
                <input
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  type="file"
                  accept="image/*"
                  className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <button
                  onClick={handleUpload}
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-sm"
                >
                  <UploadCloud size={16} />
                  Upload
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-400">Recommended size: 1600x400 — PNG/JPG, max 2MB</p>
            </div>
          </div>
        </motion.div>

        {/* Banner Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {banners.map((b) => (
            <div key={b.id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
              {editBannerId === b.id ? (
                <div className="p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Replace Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEditFile(e.target.files?.[0] ?? null)}
                    className="block w-full text-sm text-gray-600 mb-3 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <button
                    onClick={() => handleEditUpload(b.id)}
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-sm"
                  >
                    <UploadCloud size={16} />
                    Upload
                  </button>
                </div>
              ) : (
                <>
                  <div className={`relative h-44 flex items-center justify-center bg-gradient-to-br ${b.color}`}>
                    {b.image ? (
                      <img src={b.image} alt={b.title} className="w-full h-44 object-cover" />
                    ) : (
                      <div className="text-center text-gray-700 font-medium">{b.title}</div>
                    )}

                    <div className="absolute inset-0 flex items-start justify-end p-3 opacity-0 hover:opacity-100 transition-opacity">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(b.id)} className="bg-white/90 text-gray-700 px-2 py-1 rounded border"><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(b.id)} className="bg-white/90 text-red-600 px-2 py-1 rounded border"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(b.id)} className="text-sm px-3 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-100">Edit</button>
                      <button onClick={() => handleDelete(b.id)} className="text-sm px-3 py-1 rounded-md bg-red-50 text-red-600 border border-red-100">Delete</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
