import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as caseworkerPortalCtaApi from "../../../services/FeaturesPage servicee/CaseworkerPortal services/caseworkerPortalCtaApi";
import { toast } from "../../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const CaseworkerPortalCta = () => {
  const { token } = useAuth();
  const [ctas, setCtas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    heading: "",
    highlightedText: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    isActive: true,
  });

  const [currentCta, setCurrentCta] = useState(null);

  // Fetch existing CTAs on mount
  useEffect(() => {
    if (token) {
      fetchCtas();
    }
  }, [token]);

  const fetchCtas = async () => {
    try {
      setFetching(true);
      const response = await caseworkerPortalCtaApi.getAllCaseworkerPortalCtas(token);
      const ctasData = response.data || [];
      setCtas(ctasData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch caseworker portal CTAs");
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
    if (!formData.heading.trim()) {
      toast.error("Heading is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!formData.buttonText.trim()) {
      toast.error("Button Text is required");
      return false;
    }
    if (!formData.buttonLink.trim()) {
      toast.error("Button Link is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentCta(null);
    setFormData({
      heading: "",
      highlightedText: "",
      description: "",
      buttonText: "",
      buttonLink: "",
      isActive: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (cta) => {
    setIsEditing(true);
    setCurrentCta(cta);
    setFormData({
      heading: cta.heading || "",
      highlightedText: cta.highlightedText || "",
      description: cta.description || "",
      buttonText: cta.buttonText || "",
      buttonLink: cta.buttonLink || "",
      isActive: cta.isActive !== undefined ? cta.isActive : true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentCta(null);
    setFormData({
      heading: "",
      highlightedText: "",
      description: "",
      buttonText: "",
      buttonLink: "",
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
        heading: formData.heading.trim(),
        ...(formData.highlightedText && {
          highlightedText: formData.highlightedText.trim(),
        }),
        description: formData.description.trim(),
        buttonText: formData.buttonText.trim(),
        buttonLink: formData.buttonLink.trim(),
        isActive: formData.isActive,
      };

      let response;
      if (isEditing && currentCta) {
        // Update existing CTA
        response = await caseworkerPortalCtaApi.updateCaseworkerPortalCta(
          currentCta._id,
          payload,
          token
        );
        toast.success("Caseworker Portal CTA updated successfully");
      } else {
        // Create new CTA
        response = await caseworkerPortalCtaApi.createCaseworkerPortalCta(payload, token);
        toast.success("Caseworker Portal CTA created successfully");
      }

      // Refresh CTAs list
      await fetchCtas();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save caseworker portal CTA");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (cta) => {
    if (!window.confirm("Are you sure you want to delete this Caseworker Portal CTA?")) {
      return;
    }

    try {
      setLoading(true);
      await caseworkerPortalCtaApi.deleteCaseworkerPortalCta(cta._id, token);
      toast.success("Caseworker Portal CTA deleted successfully");
      await fetchCtas();
    } catch (error) {
      toast.error(error.message || "Failed to delete caseworker portal CTA");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (cta) => {
    try {
      setLoading(true);
      const newStatus = !cta.isActive;
      await caseworkerPortalCtaApi.toggleCaseworkerPortalCtaStatus(
        cta._id,
        newStatus,
        token
      );
      toast.success(
        `Caseworker Portal CTA ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchCtas();
    } catch (error) {
      toast.error(error.message || "Failed to toggle caseworker portal CTA status");
      console.error("Toggle error:", error);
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
            <p className="mt-2 text-slate-600">Manage the caseworker portal CTA (Call-to-Action)</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add CTA
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading caseworker portal CTAs...</p>
        </div>
      ) : ctas.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No caseworker portal CTAs yet. Create one to get started.</p>
        </div>
      ) : (
        /* CTAs List */
        <div className="space-y-4">
          {ctas.map((cta) => (
            <div
              key={cta._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900">{cta.heading}</h3>
                  {cta.highlightedText && (
                    <p className="mt-1 text-sm font-medium text-blue-600">{cta.highlightedText}</p>
                  )}
                  <p className="mt-2 text-sm text-slate-600">{cta.description}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 border border-slate-200">
                      Button: {cta.buttonText}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 border border-slate-200">
                      {cta.buttonLink}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        cta.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {cta.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(cta)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(cta)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      cta.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {cta.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(cta)}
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
                  {isEditing ? "Edit CTA" : "Create CTA"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Heading */}
                <div>
                  <label htmlFor="heading" className="block text-sm font-medium text-slate-700">
                    Heading (Required)
                  </label>
                  <input
                    type="text"
                    id="heading"
                    name="heading"
                    value={formData.heading}
                    onChange={handleInputChange}
                    placeholder="Enter heading"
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

                {/* Button Text */}
                <div>
                  <label htmlFor="buttonText" className="block text-sm font-medium text-slate-700">
                    Button Text (Required)
                  </label>
                  <input
                    type="text"
                    id="buttonText"
                    name="buttonText"
                    value={formData.buttonText}
                    onChange={handleInputChange}
                    placeholder="Enter button text (e.g., 'Learn More')"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Button Link */}
                <div>
                  <label htmlFor="buttonLink" className="block text-sm font-medium text-slate-700">
                    Button Link (Required)
                  </label>
                  <input
                    type="text"
                    id="buttonLink"
                    name="buttonLink"
                    value={formData.buttonLink}
                    onChange={handleInputChange}
                    placeholder="Enter button link (e.g., '/contact' or 'https://example.com')"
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

export default CaseworkerPortalCta;
