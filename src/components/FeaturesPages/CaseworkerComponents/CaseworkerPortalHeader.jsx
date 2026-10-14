import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as caseworkerPortalHeaderApi from "../../../services/FeaturesPage servicee/CaseworkerPortal services/caseworkerPortalHeaderApi";
import { toast } from "../../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const CaseworkerPortalHeader = () => {
  const { token } = useAuth();
  const [header, setHeader] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [currentHeader, setCurrentHeader] = useState(null);

  // Fetch existing header on mount
  useEffect(() => {
    if (token) {
      fetchHeader();
    }
  }, [token]);

  const fetchHeader = async () => {
    try {
      setFetching(true);
      const response = await caseworkerPortalHeaderApi.getCaseworkerPortalHeader(token);
      // Backend returns an array, extract first element (singleton)
      const headerData = response.data && response.data.length > 0 ? response.data[0] : null;
      setHeader(headerData);
    } catch (error) {
      // 404 is expected when no header exists yet
      if (error.message?.includes("404") || error.status === 404) {
        setHeader(null);
      } else {
        toast.error(error.message || "Failed to fetch caseworker portal header");
        console.error("Fetch error:", error);
      }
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
      description: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (headerData) => {
    setIsEditing(true);
    setCurrentHeader(headerData);
    setFormData({
      title: headerData.title || "",
      description: headerData.description || "",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentHeader(null);
    setFormData({
      title: "",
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
        description: formData.description.trim(),
      };

      let response;
      if (isEditing && currentHeader) {
        // Update existing header
        response = await caseworkerPortalHeaderApi.updateCaseworkerPortalHeader(currentHeader._id, payload, token);
        toast.success("Caseworker Portal Header updated successfully");
      } else {
        // Create new header
        response = await caseworkerPortalHeaderApi.createCaseworkerPortalHeader(payload, token);
        toast.success("Caseworker Portal Header created successfully");
      }

      // Refresh header
      await fetchHeader();
      handleCloseModal();
    } catch (error) {
      // Handle 409 Conflict (header already exists)
      if (error.message?.includes("409") || error.status === 409) {
        toast.error("Header already exists. Please edit the existing header instead.");
        await fetchHeader();
      } else {
        toast.error(error.message || "Failed to save caseworker portal header");
      }
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (headerData) => {
    if (!window.confirm("Are you sure you want to delete this Caseworker Portal Header?")) {
      return;
    }

    try {
      setLoading(true);
      await caseworkerPortalHeaderApi.deleteCaseworkerPortalHeader(headerData._id, token);
      toast.success("Caseworker Portal Header deleted successfully");
      await fetchHeader();
    } catch (error) {
      toast.error(error.message || "Failed to delete caseworker portal header");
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
            <h1 className="text-3xl font-bold text-slate-900">Header Section</h1>
            <p className="mt-2 text-slate-600">Manage the caseworker portal header (singleton)</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            disabled={header !== null || loading}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title={header ? "Header already exists. Edit or delete it first." : "Add Header"}
          >
            + Add Header
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading caseworker portal header...</p>
        </div>
      ) : header === null ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No caseworker portal header yet. Create one to get started.</p>
        </div>
      ) : (
        /* Header Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start gap-4">
            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-slate-900">{header.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{header.description}</p>
              {header.createdAt && (
                <p className="mt-3 text-xs text-slate-500">
                  Created: {new Date(header.createdAt).toLocaleDateString()}
                </p>
              )}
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
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit Header" : "Create Header"}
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
                    placeholder="Enter description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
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

export default CaseworkerPortalHeader;
