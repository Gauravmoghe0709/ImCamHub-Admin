import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as ourSolutionsHeaderApi from "../../services/Solutionspage services/ourSolutionsHeaderApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const OurSolutionsHeader = () => {
  const { token } = useAuth();
  const [headers, setHeaders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    highlighted_text: "",
    description: "",
    is_active: true,
  });

  const [currentHeader, setCurrentHeader] = useState(null);

  // Fetch existing headers on mount
  useEffect(() => {
    if (token) {
      fetchHeaders();
    }
  }, [token]);

  const fetchHeaders = async () => {
    try {
      setFetching(true);
      const response = await ourSolutionsHeaderApi.getAllOurSolutionsHeaders(token);
      const headersData = response.data || [];
      setHeaders(headersData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch our solutions headers");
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
    setCurrentHeader(null);
    setFormData({
      title: "",
      highlighted_text: "",
      description: "",
      is_active: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (header) => {
    setIsEditing(true);
    setCurrentHeader(header);
    setFormData({
      title: header.title || "",
      highlighted_text: header.highlighted_text || "",
      description: header.description || "",
      is_active: header.is_active !== undefined ? header.is_active : true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentHeader(null);
    setFormData({
      title: "",
      highlighted_text: "",
      description: "",
      is_active: true,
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
        ...(formData.highlighted_text && {
          highlighted_text: formData.highlighted_text.trim(),
        }),
        description: formData.description.trim(),
        is_active: formData.is_active,
      };

      if (isEditing && currentHeader) {
        // Update existing header
        await ourSolutionsHeaderApi.updateOurSolutionsHeader(
          currentHeader._id,
          payload,
          token
        );
        toast.success("Our Solutions Header updated successfully");
      } else {
        // Create new header
        await ourSolutionsHeaderApi.createOurSolutionsHeader(payload, token);
        toast.success("Our Solutions Header created successfully");
      }

      // Refresh headers list
      await fetchHeaders();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save our solutions header");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (header) => {
    if (!window.confirm("Are you sure you want to delete this Our Solutions Header?")) {
      return;
    }

    try {
      setLoading(true);
      await ourSolutionsHeaderApi.deleteOurSolutionsHeader(header._id, token);
      toast.success("Our Solutions Header deleted successfully");
      await fetchHeaders();
    } catch (error) {
      toast.error(error.message || "Failed to delete our solutions header");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (header) => {
    try {
      setLoading(true);
      const newStatus = !header.is_active;
      await ourSolutionsHeaderApi.toggleOurSolutionsHeaderStatus(
        header._id,
        newStatus,
        token
      );
      toast.success(
        `Our Solutions Header ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchHeaders();
    } catch (error) {
      toast.error(error.message || "Failed to toggle our solutions header status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const headerCountLabel = headers.length === 1 ? "1 Header" : `${headers.length} Headers`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Our Solutions Header
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {headerCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage our solutions page header</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Header
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading our solutions headers...</p>
        </div>
      ) : headers.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No our solutions headers yet. Create one to get started.</p>
        </div>
      ) : (
        /* Headers List */
        <div className="space-y-4">
          {headers.map((header) => (
            <div
              key={header._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 break-words">
                    {header.title}
                  </h3>
                  {header.highlighted_text && (
                    <p className="mt-1 text-sm font-medium text-blue-600 break-words">
                      {header.highlighted_text}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-600 break-words">
                    {header.description}
                  </p>
                  <div className="mt-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        header.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {header.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(header)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(header)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      header.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {header.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(header)}
                    disabled={loading}
                    className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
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
                  {isEditing ? "Edit Our Solutions Header" : "Create Our Solutions Header"}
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
                    placeholder="Enter header title"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Highlighted Text */}
                <div>
                  <label htmlFor="highlighted_text" className="block text-sm font-medium text-slate-700">
                    Highlighted Text (Optional)
                  </label>
                  <input
                    type="text"
                    id="highlighted_text"
                    name="highlighted_text"
                    value={formData.highlighted_text}
                    onChange={handleInputChange}
                    placeholder="Enter highlighted text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                    placeholder="Enter header description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Status Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_active"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="is_active" className="text-sm font-medium text-slate-700">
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

export default OurSolutionsHeader;
