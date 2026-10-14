import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as caseManagementApi from "../../services/Homepage services/homeCaseManagementApi";
import { toast } from "../../utils/toast";

const CaseManagementSection = () => {
  const { token } = useAuth();
  const [section, setSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    title: "",
    highlightedTitle: "",
    description: "",
    isActive: true,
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
      const response = await caseManagementApi.getCaseManagementSection(token);
      const sections = response.data ? (Array.isArray(response.data) ? response.data : [response.data]) : [];
      
      if (sections.length > 0 || (response.data && !Array.isArray(response.data))) {
        const sectionData = Array.isArray(response.data) ? sections[0] : response.data;
        setSection(sectionData);
        setFormData({
          badgeText: sectionData.badgeText || "",
          title: sectionData.title || "",
          highlightedTitle: sectionData.highlightedTitle || "",
          description: sectionData.description || "",
          isActive: sectionData.isActive !== undefined ? sectionData.isActive : true,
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
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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
    if (!formData.description.trim()) {
      toast.error("Description is required");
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
        highlightedTitle: formData.highlightedTitle.trim(),
        description: formData.description.trim(),
        isActive: formData.isActive,
      };

      if (section) {
        // Update existing
        const response = await caseManagementApi.updateCaseManagementSection(section._id, payload, token);
        setSection(response.data);
        toast.success("Case Management Section updated successfully");
      } else {
        // Create new
        const response = await caseManagementApi.createCaseManagementSection(payload, token);
        setSection(response.data);
        toast.success("Case Management Section created successfully");
      }

      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save case management section");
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
      await caseManagementApi.deleteCaseManagementSection(section._id, token);
      toast.success("Case Management Section deleted successfully");
      setSection(null);
      setFormData({
        badgeText: "",
        title: "",
        highlightedTitle: "",
        description: "",
        isActive: true,
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete case management section");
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
            <h1 className="text-3xl font-bold text-slate-900">Case Management Section</h1>
            <p className="mt-2 text-slate-600">Manage the case management section content</p>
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
          <p className="text-slate-600">Loading case management section...</p>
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
            {section.highlightedTitle && (
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Highlighted Title</p>
                <p className="text-sm text-slate-900">{section.highlightedTitle}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Description</p>
              <p className="text-sm text-slate-900">{section.description}</p>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                  section.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {section.isActive ? "Active" : "Inactive"}
              </span>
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
          <p className="text-slate-600">No case management section found. Create one to get started.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-lg bg-white p-6 shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              {section ? "Edit Case Management Section" : "Create Case Management Section"}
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

              {/* Highlighted Title */}
              <div>
                <label htmlFor="highlightedTitle" className="block text-sm font-medium text-slate-700">
                  Highlighted Title (Optional)
                </label>
                <input
                  type="text"
                  id="highlightedTitle"
                  name="highlightedTitle"
                  value={formData.highlightedTitle}
                  onChange={handleInputChange}
                  placeholder="Enter highlighted title"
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
                  placeholder="Enter description"
                  rows={4}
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

export default CaseManagementSection;
