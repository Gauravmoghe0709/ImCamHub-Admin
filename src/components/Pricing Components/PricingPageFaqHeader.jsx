import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as pricingPageFaqHeaderApi from "../../services/Pricing services/pricingPageFaqHeaderApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, X } from "lucide-react";

const PricingPageFaqHeader = () => {
  const { token } = useAuth();
  const [faqHeader, setFaqHeader] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    highlightedText: "",
  });

  const [currentHeader, setCurrentHeader] = useState(null);

  // Fetch FAQ Header on mount
  useEffect(() => {
    if (token) {
      fetchFaqHeader();
    }
  }, [token]);

  const fetchFaqHeader = async () => {
    try {
      setFetching(true);
      const response = await pricingPageFaqHeaderApi.getPricingPageFaqHeader(token);
      if (response.data) {
        setFaqHeader(response.data);
      }
    } catch (error) {
      // 404 is expected when no header exists
      if (error.message && error.message.includes("404")) {
        setFaqHeader(null);
      } else {
        toast.error(error.message || "Failed to fetch FAQ header");
      }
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
    setCurrentHeader(null);
    setFormData({
      title: "",
      highlightedText: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!faqHeader) return;
    setIsEditing(true);
    setCurrentHeader(faqHeader);
    setFormData({
      title: faqHeader.title || "",
      highlightedText: faqHeader.highlightedText || "",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentHeader(null);
    setFormData({
      title: "",
      highlightedText: "",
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
        highlightedText: formData.highlightedText.trim(),
      };

      if (isEditing && currentHeader) {
        // Update existing header
        await pricingPageFaqHeaderApi.updatePricingPageFaqHeader(currentHeader._id, payload, token);
        toast.success("FAQ header updated successfully");
      } else {
        // Create new header
        await pricingPageFaqHeaderApi.createPricingPageFaqHeader(payload, token);
        toast.success("FAQ header created successfully");
      }

      // Refresh header
      await fetchFaqHeader();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save FAQ header");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!faqHeader) return;

    if (!window.confirm("Are you sure you want to delete this FAQ header?")) {
      return;
    }

    try {
      setLoading(true);
      await pricingPageFaqHeaderApi.deletePricingPageFaqHeader(faqHeader._id, token);
      toast.success("FAQ header deleted successfully");
      setFaqHeader(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete FAQ header");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">FAQ Header</h1>
          {!faqHeader ? (
            <button
              onClick={handleOpenCreateModal}
              className="rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors"
            >
              + Add Header
            </button>
          ) : (
            <div className="flex gap-2">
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
          )}
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading FAQ header...</p>
        </div>
      ) : !faqHeader ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600 mb-6">No FAQ header exists yet. Create one to get started.</p>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 text-white px-6 py-2 font-medium hover:bg-blue-700 transition-colors"
          >
            + Add FAQ Header
          </button>
        </div>
      ) : (
        /* FAQ Header Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Title</label>
              <p className="mt-2 text-slate-900">{faqHeader.title}</p>
            </div>
            {faqHeader.highlightedText && (
              <div>
                <label className="text-sm font-medium text-slate-700">Highlighted Text</label>
                <p className="mt-2 text-slate-600">{faqHeader.highlightedText}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit FAQ Header" : "Create FAQ Header"}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Frequently Asked Questions"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Highlighted Text */}
                <div>
                  <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
                    Highlighted Text
                  </label>
                  <input
                    type="text"
                    id="highlightedText"
                    name="highlightedText"
                    value={formData.highlightedText}
                    onChange={handleInputChange}
                    placeholder="e.g., Find answers to your questions"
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

export default PricingPageFaqHeader;
