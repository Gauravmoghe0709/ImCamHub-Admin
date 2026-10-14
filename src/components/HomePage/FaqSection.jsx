import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as faqApi from "../../services/Homepage services/homeFaqApi";
import { toast } from "../../utils/toast";

const FaqSection = () => {
  const { token } = useAuth();
  const [section, setSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    title: "",
    highlightedText: "",
  });

  // Fetch section on mount
  useEffect(() => {
    if (token) {
      fetchSection();
    }
  }, [token]);

  const fetchSection = async () => {
    try {
      setFetching(true);
      const response = await faqApi.getFaqSection(token);
      const sections = response.data ? (Array.isArray(response.data) ? response.data : [response.data]) : [];

      if (sections.length > 0 || (response.data && !Array.isArray(response.data))) {
        const sectionData = Array.isArray(response.data) ? sections[0] : response.data;
        setSection(sectionData);
        setFormData({
          badgeText: sectionData.badgeText || "",
          title: sectionData.title || "",
          highlightedText: sectionData.highlightedText || "",
        });
      }
    } catch (error) {
      // Section may not exist yet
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
    if (!formData.badgeText.trim()) {
      toast.error("Badge Text is required");
      return false;
    }
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.highlightedText.trim()) {
      toast.error("Highlighted Text is required");
      return false;
    }
    return true;
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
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
        highlightedText: formData.highlightedText.trim(),
      };

      if (section) {
        // Update existing
        const response = await faqApi.updateFaqSection(section._id, payload, token);
        setSection(response.data);
        toast.success("FAQ Section updated successfully");
      } else {
        // Create new
        const response = await faqApi.createFaqSection(payload, token);
        setSection(response.data);
        toast.success("FAQ Section created successfully");
      }

      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save FAQ section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!section) return;

    if (!window.confirm("Are you sure you want to delete this section?")) {
      return;
    }

    try {
      setLoading(true);
      await faqApi.deleteFaqSection(section._id, token);
      toast.success("FAQ Section deleted successfully");
      setSection(null);
      setFormData({
        badgeText: "",
        title: "",
        highlightedText: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete FAQ section");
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
            <h1 className="text-3xl font-bold text-slate-900">FAQ Section</h1>
            <p className="mt-2 text-slate-600">Manage the FAQ section content</p>
          </div>
          <button
            onClick={handleOpenModal}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {section ? "Edit Section" : "+ Add Section"}
          </button>
        </div>
      </div>

      {/* Current Section Display */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading FAQ section...</p>
        </div>
      ) : section ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Badge Text</p>
              <p className="text-sm text-slate-900">{section.badgeText}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Title</p>
              <p className="text-sm text-slate-900">{section.title}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Highlighted Text</p>
              <p className="text-sm text-slate-900">{section.highlightedText}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-6 border-t border-slate-200">
            <button
              onClick={handleOpenModal}
              disabled={loading}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 rounded-lg border border-red-300 px-4 py-2 font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-slate-600">No FAQ section found. Create one to get started.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-lg bg-white p-6 shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              {section ? "Edit FAQ Section" : "Create FAQ Section"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Badge Text */}
              <div>
                <label htmlFor="badgeText" className="block text-sm font-medium text-slate-700">
                  Badge Text (Required)
                </label>
                <input
                  type="text"
                  id="badgeText"
                  name="badgeText"
                  value={formData.badgeText}
                  onChange={handleInputChange}
                  placeholder="Enter badge text"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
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
                  placeholder="Enter title"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* Highlighted Text */}
              <div>
                <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
                  Highlighted Text (Required)
                </label>
                <input
                  type="text"
                  id="highlightedText"
                  name="highlightedText"
                  value={formData.highlightedText}
                  onChange={handleInputChange}
                  placeholder="Enter highlighted text"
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
                  {loading ? "Saving..." : section ? "Update Section" : "Create Section"}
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
      )}
    </div>
  );
};

export default FaqSection;
