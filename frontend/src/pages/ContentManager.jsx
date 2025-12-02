import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ContentForm from "../components/ContentForm";
import { Loader } from 'lucide-react'
import { Edit, Trash2, Plus } from "lucide-react";
import { API_URL } from "../config";

function ContentManager() {
  const { token } = useContext(AuthContext);
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState(null);

  const fetchContents = async () => {
    try {
      const response = await fetch(`${API_URL}/content`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setContents(data);
    } catch (err) {
      console.error('Failed to fetch content', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this content?')) return;

    try {
      await fetch(`${API_URL}/content/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchContents();
    } catch (err) {
      console.error('Failed to delete content', err);
    }
  };

  const handleEdit = (content) => {
    setEditingContent(content);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <Loader size={40} className="text-white animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <button
          onClick={() => {
            setEditingContent(null);
            setShowForm(true);
          }}
          className="bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors inline-flex items-center gap-2"
        >
          <Plus size={20} />
          Create Post
        </button>
      </div>

      {showForm && (
        <ContentForm
          content={editingContent}
          onClose={() => {
            setShowForm(false);
            setEditingContent(null);
          }}
          onSuccess={() => {
            setShowForm(false);
            setEditingContent(null);
            fetchContents();
          }}
        />
      )}

      <div className="space-y-6">
        {contents.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No content yet. Create your first post!</p>
          </div>
        ) : (
          contents.map((content) => (
            <div key={content._id} className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{content.title}</h3>
                  <p className="text-gray-500 text-sm">
                    {new Date(content.createdAt).toLocaleDateString()} at {new Date(content.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(content)}
                    className="text-blue-500 hover:text-blue-600 p-2 transition-colors"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(content._id)}
                    className="text-red-500 hover:text-red-600 p-2 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{content.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ContentManager;
