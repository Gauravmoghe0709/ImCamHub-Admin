import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as finalCtaApi from "../../services/Pricing services/finalCtaApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2, Edit2, X } from "lucide-react";

const FinalCta = () => {
  const { token } = useAuth();
  const [finalCtas, setFinalCtas] = useState([]);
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
  const [currentFinalCta, setCurrentFinalCta] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch Final CTAs on mount
  useEffect(() => {
    if (token) {
      fetchFinalCtas();
    }
  }, [token]);

  const fetchFinalCtas = async () => {
    try {
      setFetching(true);
      const response = await finalCtaApi.getAllFinalCtas(token);
      const ctasData = Array.isArray(response.data) ? response.data : [response.data].filter(Boolean);
      setFinalCtas(ctasData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch Final CTAs");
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

      // Create preview using FileReader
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
      toast.error("Button text is required");
      return false;
    }
    if (!formData.button_link.trim()) {
      toast.error("Button link is required");
      return false;
    }
    // Image is required only when creating new Final CTA
    if (!selectedImage && !isEditing) {
      toast.error("Background image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentFinalCta(null);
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

  const handleOpenEditModal = (finalCta) => {
    setIsEditing(true);
    setCurrentFinalCta(finalCta);
    setFormData({
      heading: finalCta.heading || "",
      highlighted_text: finalCta.highlighted_text || "",
      description: finalCta.description || "",
      button_text: finalCta.button_text || "",
      button_link: finalCta.button_link || "",
      is_active: finalCta.is_active || false,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (finalCta.background_image) {
      setImagePreview(finalCta.background_image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentFinalCta(null);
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
      form.append("highlighted_text", formData.highlighted_text.trim());
      form.append("description", formData.description.trim());
      form.append("button_text", formData.button_text.trim());
      form.append("button_link", formData.button_link.trim());
      form.append("is_active", formData.is_active);

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("backgroundImage", selectedImage);
      }

      if (isEditing && currentFinalCta) {
        // Update existing Final CTA
        await finalCtaApi.updateFinalCta(currentFinalCta._id, form, token);
        toast.success("Final CTA updated successfully");
      } else {
        // Create new Final CTA
        await finalCtaApi.createFinalCta(form, token);
        toast.success("Final CTA created successfully");
      }

      // Refresh Final CTAs list
      await fetchFinalCtas();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save Final CTA");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (finalCta) => {
    if (!window.confirm("Are you sure you want to delete this Final CTA?")) {
      return;
    }

    try {
      setLoading(true);
      await finalCtaApi.deleteFinalCta(finalCta._id, token);
      toast.success("Final CTA deleted successfully");
      await fetchFinalCtas();
    } catch (error) {
      toast.error(error.message || "Failed to delete Final CTA");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const ctaCountLabel = finalCtas.length === 1 ? "1 CTA" : `${finalCtas.length} CTAs`;

  return (
    <div className="space-y-6 p-6">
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
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors"
          >
            + Add CTA
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading Final CTAs...</p>
        </div>
      ) : finalCtas.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600 mb-6">No Final CTAs found. Create one to get started.</p>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 text-white px-6 py-2 font-medium hover:bg-blue-700 transition-colors"
          >
            + Add First CTA
          </button>
        </div>
      ) : (
        /* CTAs Grid */
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          {finalCtas.map((cta) => (
            <div
              key={cta._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* CTA Header */}
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 break-words">
                    {cta.heading}
                  </h3>
                  {cta.highlighted_text && (
                    <p className="mt-1 text-sm text-blue-600 break-words">{cta.highlighted_text}</p>
                  )}
                </div>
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
                    onClick={() => handleDelete(cta)}
                    disabled={loading}
                    className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* CTA Content */}
              <div className="space-y-3">
                {/* Background Image Preview */}
                {cta.background_image && (
                  <div className="mb-3 rounded-lg overflow-hidden bg-slate-100 aspect-video">
                    <img
                      src={cta.background_image}
                      alt={cta.heading}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Description */}
                <p className="text-sm text-slate-600 line-clamp-2 break-words">
                  {cta.description}
                </p>

                {/* Button Info */}
                <div className="rounded-lg bg-blue-50 p-2">
                  <p className="text-xs font-medium text-blue-600 break-words">{cta.button_text}</p>
                </div>

                {/* Active Status */}
                {cta.is_active && (
                  <div className="inline-block">
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                      Active
                    </span>
                  </div>
                )}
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
              <div className="mb-6 border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit Final CTA" : "Create Final CTA"}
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
                {/* Heading */}
                <div>
                  <label htmlFor="heading" className="block text-sm font-medium text-slate-700">
                    Heading <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="heading"
                    name="heading"
                    value={formData.heading}
                    onChange={handleInputChange}
                    placeholder="e.g., Ready to get started?"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Highlighted Text */}
                <div>
                  <label htmlFor="highlighted_text" className="block text-sm font-medium text-slate-700">
                    Highlighted Text
                  </label>
                  <input
                    type="text"
                    id="highlighted_text"
                    name="highlighted_text"
                    value={formData.highlighted_text}
                    onChange={handleInputChange}
                    placeholder="e.g., Special offer text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                    Description <span className="text-red-500">*</span>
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
                    Button Text <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="button_text"
                    name="button_text"
                    value={formData.button_text}
                    onChange={handleInputChange}
                    placeholder="e.g., Get Started Now"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Button Link */}
                <div>
                  <label htmlFor="button_link" className="block text-sm font-medium text-slate-700">
                    Button Link <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="button_link"
                    name="button_link"
                    value={formData.button_link}
                    onChange={handleInputChange}
                    placeholder="e.g., /contact or https://example.com"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Is Active */}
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
                    Mark as Active
                  </label>
                </div>

                {/* Background Image */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Background Image {!isEditing && <span className="text-red-500">*</span>}
                  </label>

                  {/* Image Preview */}
                  {imagePreview && (
                    <div className="mb-4 rounded-lg overflow-hidden bg-slate-100 relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                      />
                      <button
                        type="button"
                        onClick={clearImagePreview}
                        className="absolute top-2 right-2 rounded-lg bg-red-600 text-white p-1 hover:bg-red-700 transition-colors"
                        title="Remove image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}

                  {/* File Input */}
                  <div className="rounded-lg border border-slate-300 p-4">
                    <input
                      type="file"
                      ref={imageInputRef}
                      onChange={handleImageSelect}
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="flex items-center justify-center w-full gap-2 text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      <Upload size={18} />
                      <span className="text-sm">
                        {selectedImage ? "Change Image" : "Choose Image"}
                      </span>
                    </button>
                    <p className="mt-2 text-xs text-slate-500">
                      JPEG, PNG, WebP, or GIF (max 5 MB)
                    </p>
                  </div>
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
