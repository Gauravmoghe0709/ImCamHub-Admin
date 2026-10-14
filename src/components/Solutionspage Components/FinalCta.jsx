import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as finalCtaApi from "../../services/Solutionspage services/finalCtaApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const FinalCta = () => {
  const { token } = useAuth();
  const [ctas, setCtas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    heading: "",
    highlighted_text: "",
    description: "",
    button_text: "",
    button_link: "",
    is_active: false,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentCta, setCurrentCta] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing CTAs on mount
  useEffect(() => {
    if (token) {
      fetchCtas();
    }
  }, [token]);

  const fetchCtas = async () => {
    try {
      setFetching(true);
      const response = await finalCtaApi.getAllFinalCtas(token);
      const ctasData = response.data || [];
      setCtas(ctasData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch final CTAs");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      if (!validImageTypes.includes(file.type)) {
        toast.error("Invalid image format. Please use JPEG, PNG, WebP, or GIF.");
        if (imageInputRef.current) {
          imageInputRef.current.value = "";
        }
        return;
      }

      // Validate file size (5MB limit)
      const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
      if (file.size > MAX_IMAGE_SIZE) {
        toast.error("Image must be 5 MB or smaller");
        if (imageInputRef.current) {
          imageInputRef.current.value = "";
        }
        return;
      }

      setSelectedImage(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImagePreview = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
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
    if (!formData.button_text.trim()) {
      toast.error("Button Text is required");
      return false;
    }
    if (!formData.button_link.trim()) {
      toast.error("Button Link is required");
      return false;
    }
    // Background image is required only when creating new CTA
    if (!selectedImage && !isEditing) {
      toast.error("Background Image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentCta(null);
    setFormData({
      heading: "",
      highlighted_text: "",
      description: "",
      button_text: "",
      button_link: "",
      is_active: false,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (cta) => {
    setIsEditing(true);
    setCurrentCta(cta);
    setFormData({
      heading: cta.heading || "",
      highlighted_text: cta.highlighted_text || "",
      description: cta.description || "",
      button_text: cta.button_text || "",
      button_link: cta.button_link || "",
      is_active: cta.is_active !== undefined ? cta.is_active : false,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (cta.background_image) {
      setImagePreview(cta.background_image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentCta(null);
    setFormData({
      heading: "",
      highlighted_text: "",
      description: "",
      button_text: "",
      button_link: "",
      is_active: false,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Create FormData for multipart upload
      const form = new FormData();
      form.append("heading", formData.heading.trim());
      if (formData.highlighted_text) {
        form.append("highlighted_text", formData.highlighted_text.trim());
      }
      form.append("description", formData.description.trim());
      form.append("button_text", formData.button_text.trim());
      form.append("button_link", formData.button_link.trim());
      form.append("is_active", formData.is_active);

      // Append background image only if a new image was selected
      if (selectedImage) {
        form.append("backgroundImage", selectedImage);
      }

      if (isEditing && currentCta) {
        // Update existing CTA
        await finalCtaApi.updateFinalCta(currentCta._id, form, token);
        toast.success("Final CTA updated successfully");
      } else {
        // Create new CTA
        await finalCtaApi.createFinalCta(form, token);
        toast.success("Final CTA created successfully");
      }

      // Refresh CTAs list
      await fetchCtas();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save final CTA");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (cta) => {
    if (!window.confirm("Are you sure you want to delete this Final CTA?")) {
      return;
    }

    try {
      setLoading(true);
      await finalCtaApi.deleteFinalCta(cta._id, token);
      toast.success("Final CTA deleted successfully");
      await fetchCtas();
    } catch (error) {
      toast.error(error.message || "Failed to delete final CTA");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (cta) => {
    try {
      setLoading(true);
      const newStatus = !cta.is_active;

      // Create minimal FormData for update
      const form = new FormData();
      form.append("is_active", newStatus);

      await finalCtaApi.updateFinalCta(cta._id, form, token);
      toast.success(
        `Final CTA ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchCtas();
    } catch (error) {
      toast.error(error.message || "Failed to toggle final CTA status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const ctaCountLabel = ctas.length === 1 ? "1 CTA" : `${ctas.length} CTAs`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Final CTA
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {ctaCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage final call-to-action sections</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add CTA
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading final CTAs...</p>
        </div>
      ) : ctas.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No final CTAs yet. Create one to get started.</p>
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
                {/* Background Image Preview */}
                {cta.background_image && (
                  <div className="h-32 w-48 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={cta.background_image}
                      alt={cta.heading}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 break-words">
                        {cta.heading}
                      </h3>
                      {cta.highlighted_text && (
                        <p className="mt-1 text-sm font-medium text-blue-600 break-words">
                          {cta.highlighted_text}
                        </p>
                      )}
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2 break-words">
                        {cta.description}
                      </p>
                      <div className="mt-3 flex items-center gap-3 flex-wrap text-xs">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${
                            cta.is_active
                              ? "bg-green-50 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {cta.is_active ? "Active" : "Inactive"}
                        </span>
                        <span className="text-slate-500">
                          Button: {cta.button_text}
                        </span>
                      </div>
                    </div>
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
                      cta.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {cta.is_active ? "Deactivate" : "Activate"}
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
                  {isEditing ? "Edit Final CTA" : "Create Final CTA"}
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
                    placeholder="Enter CTA heading"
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
                    placeholder="Enter CTA description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Button Text */}
                <div>
                  <label htmlFor="button_text" className="block text-sm font-medium text-slate-700">
                    Button Text (Required)
                  </label>
                  <input
                    type="text"
                    id="button_text"
                    name="button_text"
                    value={formData.button_text}
                    onChange={handleInputChange}
                    placeholder="Enter button text (e.g., Get Started)"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Button Link */}
                <div>
                  <label htmlFor="button_link" className="block text-sm font-medium text-slate-700">
                    Button Link (Required)
                  </label>
                  <input
                    type="text"
                    id="button_link"
                    name="button_link"
                    value={formData.button_link}
                    onChange={handleInputChange}
                    placeholder="Enter button link (e.g., https://example.com)"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Background Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Background Image {!isEditing && "(Required)"}{" "}
                    <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="relative h-48 w-full rounded-lg border border-slate-300 overflow-hidden bg-slate-100">
                        <img
                          src={imagePreview}
                          alt="Background preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={clearImagePreview}
                          className="absolute top-2 right-2 rounded-full bg-red-600 p-2 text-white hover:bg-red-700 transition-colors"
                          title="Remove image"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}

                    {/* File Input */}
                    <div className="flex items-center gap-3">
                      <label className="flex-1 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 cursor-pointer hover:border-blue-500 transition-colors">
                        <Upload size={18} className="text-slate-500" />
                        <span className="text-sm font-medium text-slate-700">
                          {selectedImage ? selectedImage.name : "Choose background image"}
                        </span>
                        <input
                          ref={imageInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageSelect}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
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

export default FinalCta;
