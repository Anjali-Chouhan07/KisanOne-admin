import React, { useState } from "react";
import { PlusCircle, Edit2, Trash2 } from "lucide-react";

export default function Schemes() {
  
  const [schemes, setSchemes] = useState([]);
  const [showSchemeForm, setShowSchemeForm] = useState(false);
  const [schemeData, setSchemeData] = useState({
    title: "",
    description: "",
    tag: "",
    category: "",
  });

  const handleAddScheme = () => {
    if (!schemeData.title || !schemeData.description || !schemeData.tag || !schemeData.category) {
      alert("Please fill all fields!");
      return;
    }
    const newScheme = {
      ...schemeData,
      tags: schemeData.tag.split(",").map((t) => t.trim()),
    };
    setSchemes([...schemes, newScheme]);
    setSchemeData({ title: "", description: "", tag: "", category: "" });
    setShowSchemeForm(false);
  };

  const handleDeleteScheme = (index) => {
    setSchemes(schemes.filter((_, i) => i !== index));
  };

  const handleEditScheme = (index) => {
    const updated = [...schemes];
    const newTitle = prompt("Edit Title:", updated[index].title);
    if (newTitle) updated[index].title = newTitle;
    setSchemes(updated);
  };

  // ---------------- POSTS ----------------
  const [posts, setPosts] = useState([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [postData, setPostData] = useState({
    title: "",
    description: "",
  });

  const handleAddPost = () => {
    if (!postData.title || !postData.description) {
      alert("Please fill all fields!");
      return;
    }
    setPosts([...posts, postData]);
    setPostData({ title: "", description: "" });
    setShowPostForm(false);
  };

  const handleDeletePost = (index) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const handleEditPost = (index) => {
    const updated = [...posts];
    const newTitle = prompt("Edit Title:", updated[index].title);
    if (newTitle) updated[index].title = newTitle;
    setPosts(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-10 py-8 space-y-10">
      {/* ================= SCHEMES SECTION ================= */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-emerald-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-emerald-700">Schemes</h2>
          <button
            onClick={() => setShowSchemeForm(!showSchemeForm)}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
          >
            <PlusCircle size={18} />
            {showSchemeForm ? "Close" : "Add Scheme"}
          </button>
        </div>

        {showSchemeForm && (
          <div className="bg-gray-50 border border-emerald-100 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
              <input
                type="text"
                placeholder="Enter Scheme Title"
                value={schemeData.title}
                onChange={(e) => setSchemeData({ ...schemeData, title: e.target.value })}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-400"
              />
              <input
                type="text"
                placeholder="Enter Category"
                value={schemeData.category}
                onChange={(e) => setSchemeData({ ...schemeData, category: e.target.value })}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <textarea
              placeholder="Enter Scheme Description"
              value={schemeData.description}
              onChange={(e) => setSchemeData({ ...schemeData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 h-24 resize-none focus:ring-2 focus:ring-emerald-400"
            />

            <input
              type="text"
              placeholder="Enter Tags (comma separated)"
              value={schemeData.tag}
              onChange={(e) => setSchemeData({ ...schemeData, tag: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full mb-4 focus:ring-2 focus:ring-emerald-400"
            />

            <button
              onClick={handleAddScheme}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Add Scheme
            </button>
          </div>
        )}

        {/* Scheme List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme, index) => (
            <div
              key={index}
              className="bg-white border border-emerald-100 rounded-xl shadow-sm p-5 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{scheme.title}</h3>
              <p className="text-gray-600 mb-3 text-sm">{scheme.description}</p>
              <p className="text-sm text-emerald-700 font-medium mb-2">
                Category: {scheme.category}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {scheme.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-emerald-100 text-emerald-700 px-3 py-1 text-sm rounded-full font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => handleEditScheme(index)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDeleteScheme(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {schemes.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No schemes added yet.</p>
        )}
      </div>

      {/* ================= POSTS SECTION ================= */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-blue-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-blue-700">Posts</h2>
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            <PlusCircle size={18} />
            {showPostForm ? "Close" : "Add Post"}
          </button>
        </div>

        {showPostForm && (
          <div className="bg-gray-50 border border-blue-100 rounded-xl p-6 mb-8">
            <input
              type="text"
              placeholder="Enter Post Title"
              value={postData.title}
              onChange={(e) => setPostData({ ...postData, title: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2 mb-4 w-full focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              placeholder="Enter Post Description"
              value={postData.description}
              onChange={(e) => setPostData({ ...postData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 h-24 resize-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleAddPost}
              className="bg-emerald-600 text-white px-5 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
            >
              Add Post
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 rounded-xl shadow-sm p-5 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{post.description}</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => handleEditPost(index)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDeletePost(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No posts added yet.</p>
        )}
      </div>
    </div>
  );
} 
