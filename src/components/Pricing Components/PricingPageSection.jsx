import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as pricingPageApi from "../../services/Pricing services/pricingPageApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const PricingPageSection = () => {
  const { token } = useAuth();
  const [pricingPages, setPricingPages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    title: "",
    description: "",
    pricingLabel: "",
    price: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentPricingPage, setCurrentPricingPage] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing pricing pages on mount
  useEffect(() => {
    if (token) {
      fetchPricingPages();
    }
  }, [token]);

  const fetchPricingPages = async () => {
    try {
      setFetching(true);
      const response = await pricingPageApi.getPricingPageAdmin(token);
      const pricingData = Array.isArray(response.data) ? response.data : [response.data].filter(Boolean);
      setPricingPages(pricingData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch pricing page");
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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.badgeText.trim()) {
      toast.error("Badge text is required");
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
    // Image is required only when creating new pricing page
    if (!selectedImage && !isEditing) {
      toast.error("Image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentPricingPage(null);
    setFormData({
      badgeText: "",
      title: "",
      description: "",
      pricingLabel: "",
      price: "",
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (pricingPage) => {
    setIsEditing(true);
    setCurrentPricingPage(pricingPage);
    setFormData({
      badgeText: pricingPage.badgeText || "",
      title: pricingPage.title || "",
      description: pricingPage.description || "",
      pricingLabel: pricingPage.pricingLabel || "",
      price: pricingPage.price || "",
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (pricingPage.image) {
      setImagePreview(pricingPage.image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentPricingPage(null);
    setFormData({
      badgeText: "",
      title: "",
      description: "",
      pricingLabel: "",
      price: "",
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
      form.append("badgeText", formData.badgeText.trim());
      form.append("title", formData.title.trim());
      form.append("description", formData.description.trim());
      form.append("pricingLabel", formData.pricingLabel.trim());
      form.append("price", formData.price.trim());

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("image", selectedImage);
      }

      if (isEditing && currentPricingPage) {
        // Update existing pricing page
        await pricingPageApi.updatePricingPage(currentPricingPage._id, form, token);
        toast.success("Pricing Page updated successfully");
      } else {
        // Create new pricing page
        await pricingPageApi.createPricingPage(form, token);
        toast.success("Pricing Page created successfully");
      }

      // Refresh pricing pages list
      await fetchPricingPages();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save pricing page");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (pricingPage) => {
    if (!window.confirm("Are you sure you want to delete this Pricing Page?")) {
      return;
    }

    try {
      setLoading(true);
      await pricingPageApi.deletePricingPage(pricingPage._id, token);
      toast.success("Pricing Page deleted successfully");
      await fetchPricingPages();
    } catch (error) {
      toast.error(error.message || "Failed to delete pricing page");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const pricingPageCountLabel = pricingPages.length === 1 ? "1 Page" : `${pricingPages.length} Pages`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Pricing Page
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {pricingPageCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage pricing page section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Pricing Page
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading pricing page...</p>
        </div>
      ) : pricingPages.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No pricing page yet. Create one to get started.</p>
        </div>
      ) : (
        /* Pricing Pages List */
        <div className="space-y-4">
          {pricingPages.map((pricingPage) => (
            <div
              key={pricingPage._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {pricingPage.image && (
                  <div className="h-32 w-40 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={pricingPage.image}
                      alt={pricingPage.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 mb-2">
                    {pricingPage.badgeText}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 break-words">
                    {pricingPage.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 break-words">
                    {pricingPage.description}
                  </p>
                  {pricingPage.pricingLabel && pricingPage.price && (
                    <div className="mt-3">
                      <p className="text-sm text-slate-500">
                        <span className="font-medium">{pricingPage.pricingLabel}:</span> {pricingPage.price}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(pricingPage)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(pricingPage)}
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
                  {isEditing ? "Edit Pricing Page" : "Create Pricing Page"}
                </h2>
              </div>

              {/* Modal Form */}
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
                    placeholder="Enter pricing page title"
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
                    placeholder="Enter pricing page description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Pricing Label */}
                <div>
                  <label htmlFor="pricingLabel" className="block text-sm font-medium text-slate-700">
                    Pricing Label (Optional)
                  </label>
                  <input
                    type="text"
                    id="pricingLabel"
                    name="pricingLabel"
                    value={formData.pricingLabel}
                    onChange={handleInputChange}
                    placeholder="e.g., Starting at"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Price */}
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-slate-700">
                    Price (Optional)
                  </label>
                  <input
                    type="text"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g., $99/month"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Image {!isEditing && "(Required)"}{" "}
                    <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="relative h-48 w-full rounded-lg border border-slate-300 overflow-hidden bg-slate-100">
                        <img
                          src={imagePreview}
                          alt="Pricing page preview"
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
                          {selectedImage ? selectedImage.name : "Choose pricing page image"}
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

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Saving..." : isEditing ? "Update Pricing Page" : "Create Pricing Page"}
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

export default PricingPageSection;
