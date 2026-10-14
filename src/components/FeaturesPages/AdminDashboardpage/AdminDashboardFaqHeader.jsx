import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as adminDashboardFaqApi from "../../../services/FeaturesPage servicee/AdminDashboard services/adminDashboardFaqApi";
import { toast } from "../../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const AdminDashboardFaqHeader = () => {
  const { token } = useAuth();
  const [header, setHeader] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    highlightedText: "",
    description: "",
  });

  // Fetch header on mount
  useEffect(() => {
    if (token) {
      fetchHeader();
    }
  }, [token]);

  const fetchHeader = async () => {
    try {
      setFetching(true);
      const response = await adminDashboardFaqApi.getFaqHeader(token);
      const headerData = response.data || [];
      // Get the first header if it exists (singleton)
      if (Array.isArray(headerData) && headerData.length > 0) {
        setHeader(headerData[0]);
        setFormData({
          title: headerData[0].title || "",
          highlightedText: headerData[0].highlightedText || "",
          description: headerData[0].description || "",
        });
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch FAQ header");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      title: "",
      highlightedText: "",
      description: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!header) return;
    setIsEditing(true);
    setFormData({
      title: header.title || "",
      highlightedText: header.highlightedText || "",
      description: header.description || "",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormData({
      title: "",
      highlightedText: "",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title: formData.title.trim(),
        ...(formData.highlightedText && {
          highlightedText: formData.highlightedText.trim(),
        }),
        ...(formData.description && {
          description: formData.description.trim(),
        }),
      };

      let response;
      if (isEditing && header) {
        // Update existing header
        response = await adminDashboardFaqApi.updateFaqHeader(
          header._id,
          payload,
          token
        );
        toast.success("FAQ Header updated successfully");
      } else {
        // Create new header
        response = await adminDashboardFaqApi.createFaqHeader(payload, token);
        toast.success("FAQ Header created successfully");
      }

      // Update header
      setHeader(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save FAQ header");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!header) return;

    if (!window.confirm("Are you sure you want to delete this FAQ Header?")) {
      return;
    }

    try {
      setLoading(true);
      await adminDashboardFaqApi.deleteFaqHeader(header._id, token);
      toast.success("FAQ Header deleted successfully");
      setHeader(null);
      setFormData({
        title: "",
        highlightedText: "",
        description: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete FAQ header");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">FAQ Header</h1>
            <p className="mt-2 text-slate-600">Manage the FAQ section header</p>
          </div>
          {!header && (
            <button
              onClick={handleOpenCreateModal}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
            >
              + Add Header
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading FAQ header...</p>
        </div>
      ) : header ? (
        /* Header Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900">{header.title}</h2>
              {header.highlightedText && (
                <p className="mt-2 text-sm text-blue-600 font-medium">
                  {header.highlightedText}
                </p>
              )}
              {header.description && (
                <p className="mt-2 text-sm text-slate-600">{header.description}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={handleOpenEditModal}
                disabled={loading}
                className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Edit"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No FAQ header yet. Create one to get started.</p>
          <button
            onClick={handleOpenCreateModal}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Header
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit FAQ Header" : "Create FAQ Header"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700">
                    Title (Required)
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter title"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Highlighted Text */}
                <div>
                  <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
                    Highlighted Text (Optional)
                  </label>
                  <input
                    type="text"
                    id="highlightedText"
                    name="highlightedText"
                    value={formData.highlightedText}
                    onChange={handleInputChange}
                    placeholder="Enter highlighted text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                    Description (Optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Saving..." : isEditing ? "Update Header" : "Create Header"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    disabled={loading}
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardFaqHeader;
