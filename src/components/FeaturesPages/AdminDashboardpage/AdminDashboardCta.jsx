import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as adminDashboardCtaApi from "../../../services/FeaturesPage servicee/AdminDashboard services/adminDashboardCtaApi";
import { toast } from "../../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const AdminDashboardCta = () => {
  const { token } = useAuth();
  const [cta, setCta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    highlightedText: "",
    description: "",
    ctaText: "",
    ctaLink: "",
  });

  // Fetch CTA on mount
  useEffect(() => {
    if (token) {
      fetchCta();
    }
  }, [token]);

  const fetchCta = async () => {
    try {
      setFetching(true);
      const response = await adminDashboardCtaApi.getAllFeaturePageCtas(token);
      const ctasData = response.data || [];
      // Get the first CTA if it exists (singleton)
      if (Array.isArray(ctasData) && ctasData.length > 0) {
        setCta(ctasData[0]);
        setFormData({
          title: ctasData[0].title || "",
          highlightedText: ctasData[0].highlightedText || "",
          description: ctasData[0].description || "",
          ctaText: ctasData[0].ctaText || "",
          ctaLink: ctasData[0].ctaLink || "",
        });
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch CTA");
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
    if (!formData.ctaText.trim()) {
      toast.error("CTA Text is required");
      return false;
    }
    if (!formData.ctaLink.trim()) {
      toast.error("CTA Link is required");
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
      ctaText: "",
      ctaLink: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!cta) return;
    setIsEditing(true);
    setFormData({
      title: cta.title || "",
      highlightedText: cta.highlightedText || "",
      description: cta.description || "",
      ctaText: cta.ctaText || "",
      ctaLink: cta.ctaLink || "",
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
      ctaText: "",
      ctaLink: "",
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
        ctaText: formData.ctaText.trim(),
        ctaLink: formData.ctaLink.trim(),
      };

      let response;
      if (isEditing && cta) {
        // Update existing CTA
        response = await adminDashboardCtaApi.updateFeaturePageCta(
          cta._id,
          payload,
          token
        );
        toast.success("CTA updated successfully");
      } else {
        // Create new CTA
        response = await adminDashboardCtaApi.createFeaturePageCta(payload, token);
        toast.success("CTA created successfully");
      }

      // Update CTA
      setCta(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save CTA");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!cta) return;

    if (!window.confirm("Are you sure you want to delete this CTA?")) {
      return;
    }

    try {
      setLoading(true);
      await adminDashboardCtaApi.deleteFeaturePageCta(cta._id, token);
      toast.success("CTA deleted successfully");
      setCta(null);
      setFormData({
        title: "",
        highlightedText: "",
        description: "",
        ctaText: "",
        ctaLink: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete CTA");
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
            <h1 className="text-3xl font-bold text-slate-900">CTA Section</h1>
            <p className="mt-2 text-slate-600">Manage the call-to-action section</p>
          </div>
          {!cta && (
            <button
              onClick={handleOpenCreateModal}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
            >
              + Add CTA
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading CTA...</p>
        </div>
      ) : cta ? (
        /* CTA Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900">{cta.title}</h2>
              {cta.highlightedText && (
                <p className="mt-2 text-sm text-blue-600 font-medium">
                  {cta.highlightedText}
                </p>
              )}
              {cta.description && (
                <p className="mt-2 text-sm text-slate-600">{cta.description}</p>
              )}
              <div className="mt-4 flex items-center gap-4">
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {cta.ctaText}
                </span>
                <span className="text-xs text-slate-500">
                  Link: {cta.ctaLink}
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
          <p className="text-slate-600">No CTA yet. Create one to get started.</p>
          <button
            onClick={handleOpenCreateModal}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add CTA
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
                  {isEditing ? "Edit CTA" : "Create CTA"}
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

                {/* CTA Text */}
                <div>
                  <label htmlFor="ctaText" className="block text-sm font-medium text-slate-700">
                    CTA Text (Required)
                  </label>
                  <input
                    type="text"
                    id="ctaText"
                    name="ctaText"
                    value={formData.ctaText}
                    onChange={handleInputChange}
                    placeholder="Enter CTA button text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* CTA Link */}
                <div>
                  <label htmlFor="ctaLink" className="block text-sm font-medium text-slate-700">
                    CTA Link (Required)
                  </label>
                  <input
                    type="text"
                    id="ctaLink"
                    name="ctaLink"
                    value={formData.ctaLink}
                    onChange={handleInputChange}
                    placeholder="Enter CTA link URL"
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
                    {loading ? "Saving..." : isEditing ? "Update CTA" : "Create CTA"}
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

export default AdminDashboardCta;
