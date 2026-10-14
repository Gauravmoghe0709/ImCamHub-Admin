import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as bookDemoPageApi from "../../services/BookDemopage services/bookDemoPageApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const BookDemoPageSection = () => {
  const { token } = useAuth();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    title: "",
    description: "",
    isActive: true,
  });

  // Fetch page on mount
  useEffect(() => {
    if (token) {
      fetchPage();
    }
  }, [token]);

  const fetchPage = async () => {
    try {
      setFetching(true);
      const response = await bookDemoPageApi.getBookDemoPage(token);
      if (response.data) {
        setPage(response.data);
        setFormData({
          badgeText: response.data.badgeText || "",
          title: response.data.title || "",
          description: response.data.description || "",
          isActive: response.data.isActive !== undefined ? response.data.isActive : true,
        });
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch book demo page");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      badgeText: "",
      title: "",
      description: "",
      isActive: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!page) return;
    setIsEditing(true);
    setFormData({
      badgeText: page.badgeText || "",
      title: page.title || "",
      description: page.description || "",
      isActive: page.isActive !== undefined ? page.isActive : true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormData({
      badgeText: "",
      title: "",
      description: "",
      isActive: true,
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
        badgeText: formData.badgeText.trim(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        isActive: formData.isActive,
      };

      let response;
      if (isEditing && page) {
        // Update existing page
        response = await bookDemoPageApi.updateBookDemoPage(
          page._id,
          payload,
          token
        );
        toast.success("Book Demo Page updated successfully");
      } else {
        // Create new page
        response = await bookDemoPageApi.createBookDemoPage(
          payload,
          token
        );
        toast.success("Book Demo Page created successfully");
      }

      // Update page
      setPage(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save book demo page");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!page) return;

    if (!window.confirm("Are you sure you want to delete this Book Demo Page?")) {
      return;
    }

    try {
      setLoading(true);
      await bookDemoPageApi.deleteBookDemoPage(page._id, token);
      toast.success("Book Demo Page deleted successfully");
      setPage(null);
      setFormData({
        badgeText: "",
        title: "",
        description: "",
        isActive: true,
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete book demo page");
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
            <h1 className="text-3xl font-bold text-slate-900">Book Demo Page</h1>
            <p className="mt-2 text-slate-600">Manage the book demo page content</p>
          </div>
          {!page && (
            <button
              onClick={handleOpenCreateModal}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
            >
              + Add Page
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading book demo page...</p>
        </div>
      ) : page ? (
        /* Page Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {page.badgeText && (
                <span className="inline-block mb-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {page.badgeText}
                </span>
              )}
              <h2 className="text-lg font-semibold text-slate-900">{page.title}</h2>
              <p className="mt-3 text-sm text-slate-600 whitespace-pre-wrap">{page.description}</p>
              <div className="mt-4 flex items-center gap-4">
                {/* Status Badge */}
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    page.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {page.isActive ? "Active" : "Inactive"}
                </span>
              </div>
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
          <p className="text-slate-600">No book demo page yet. Create one to get started.</p>
          <button
            onClick={handleOpenCreateModal}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Page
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
                  {isEditing ? "Edit Book Demo Page" : "Create Book Demo Page"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Badge Text */}
                <div>
                  <label htmlFor="badgeText" className="block text-sm font-medium text-slate-700">
                    Badge Text (Optional)
                  </label>
                  <input
                    type="text"
                    id="badgeText"
                    name="badgeText"
                    value={formData.badgeText}
                    onChange={handleInputChange}
                    placeholder="e.g., New, Popular, Featured"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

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
                    placeholder="Enter page title"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                    Description (Required)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter page description"
                    rows={6}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Status Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="isActive" className="text-sm font-medium text-slate-700">
                    Active (visible on public site)
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Saving..." : isEditing ? "Update Page" : "Create Page"}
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

export default BookDemoPageSection;
