import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as sponsorBusinessContentApi from "../../../services/FeaturesPage servicee/SponsorshipPage services/sponsorBusinessContentApi";
import { toast } from "../../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const SponsorBusinessContent = () => {
  const { token } = useAuth();
  const [contentList, setContentList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badge_text: "",
    heading: "",
    description: "",
    secondary_description: "",
    is_active: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentContent, setCurrentContent] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing content on mount
  useEffect(() => {
    if (token) {
      fetchContent();
    }
  }, [token]);

  const fetchContent = async () => {
    try {
      setFetching(true);
      const response = await sponsorBusinessContentApi.getAllSponsorBusinessContent(token);
      const contentData = response.data || [];
      setContentList(contentData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch sponsor business content");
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
    if (!formData.badge_text.trim()) {
      toast.error("Badge text is required");
      return false;
    }
    if (!formData.heading.trim()) {
      toast.error("Heading is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    // Hero image is required only when creating new content
    if (!selectedImage && !isEditing) {
      toast.error("Hero image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentContent(null);
    setFormData({
      badge_text: "",
      heading: "",
      description: "",
      secondary_description: "",
      is_active: true,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (content) => {
    setIsEditing(true);
    setCurrentContent(content);
    setFormData({
      badge_text: content.badge_text || "",
      heading: content.heading || "",
      description: content.description || "",
      secondary_description: content.secondary_description || "",
      is_active: content.is_active !== undefined ? content.is_active : true,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (content.hero_image) {
      setImagePreview(content.hero_image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentContent(null);
    setFormData({
      badge_text: "",
      heading: "",
      description: "",
      secondary_description: "",
      is_active: true,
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
      form.append("badge_text", formData.badge_text.trim());
      form.append("heading", formData.heading.trim());
      form.append("description", formData.description.trim());
      if (formData.secondary_description.trim()) {
        form.append("secondary_description", formData.secondary_description.trim());
      }
      form.append("is_active", formData.is_active);

      // Append hero image only if a new image was selected
      if (selectedImage) {
        form.append("hero_image", selectedImage);
      }

      let response;
      if (isEditing && currentContent) {
        // Update existing content
        response = await sponsorBusinessContentApi.updateSponsorBusinessContent(
          currentContent._id,
          form,
          token
        );
        toast.success("Sponsor Business content updated successfully");
      } else {
        // Create new content
        response = await sponsorBusinessContentApi.createSponsorBusinessContent(form, token);
        toast.success("Sponsor Business content created successfully");
      }

      // Refresh content list
      await fetchContent();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save sponsor business content");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (content) => {
    if (!window.confirm("Are you sure you want to delete this Sponsor Business content?")) {
      return;
    }

    try {
      setLoading(true);
      await sponsorBusinessContentApi.deleteSponsorBusinessContent(content._id, token);
      toast.success("Sponsor Business content deleted successfully");
      await fetchContent();
    } catch (error) {
      toast.error(error.message || "Failed to delete sponsor business content");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (content) => {
    try {
      setLoading(true);
      const newStatus = !content.is_active;
      await sponsorBusinessContentApi.toggleSponsorBusinessContentStatus(
        content._id,
        newStatus,
        token
      );
      toast.success(
        `Sponsor Business content ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchContent();
    } catch (error) {
      toast.error(error.message || "Failed to toggle sponsor business content status");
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
            <h1 className="text-3xl font-bold text-slate-900">Sponsor Business</h1>
            <p className="mt-2 text-slate-600">Manage sponsor business content</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Content
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading sponsor business content...</p>
        </div>
      ) : contentList.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No sponsor business content yet. Create one to get started.</p>
        </div>
      ) : (
        /* Content List */
        <div className="space-y-4">
          {contentList.map((content) => (
            <div
              key={content._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {content.hero_image && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={content.hero_image}
                      alt={content.heading}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-2">
                        {content.badge_text}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 truncate">
                        {content.heading}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                        {content.description}
                      </p>
                      {content.secondary_description && (
                        <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                          {content.secondary_description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-3">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        content.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {content.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(content)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(content)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      content.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {content.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(content)}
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
                  {isEditing ? "Edit Sponsor Business Content" : "Create Sponsor Business Content"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Badge Text */}
                <div>
                  <label htmlFor="badge_text" className="block text-sm font-medium text-slate-700">
                    Badge Text (Required)
                  </label>
                  <input
                    type="text"
                    id="badge_text"
                    name="badge_text"
                    value={formData.badge_text}
                    onChange={handleInputChange}
                    placeholder="Enter badge text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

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
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Secondary Description */}
                <div>
                  <label htmlFor="secondary_description" className="block text-sm font-medium text-slate-700">
                    Secondary Description (Optional)
                  </label>
                  <textarea
                    id="secondary_description"
                    name="secondary_description"
                    value={formData.secondary_description}
                    onChange={handleInputChange}
                    placeholder="Enter secondary description (optional)"
                    rows={2}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                {/* Hero Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Hero Image {!isEditing && "(Required)"}{" "}
                    <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="relative h-48 w-full rounded-lg border border-slate-300 overflow-hidden bg-slate-100">
                        <img
                          src={imagePreview}
                          alt="Hero preview"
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
                          {selectedImage ? selectedImage.name : "Choose hero image"}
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
                    {loading ? "Saving..." : isEditing ? "Update Content" : "Create Content"}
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

export default SponsorBusinessContent;
