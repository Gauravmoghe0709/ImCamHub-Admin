import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as footerLogoApi from "../../services/Footerpage services/footerLogoApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const FooterLogo = () => {
  const { token } = useAuth();
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    description: "",
    isActive: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentLogo, setCurrentLogo] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing logos on mount
  useEffect(() => {
    if (token) {
      fetchLogos();
    }
  }, [token]);

  const fetchLogos = async () => {
    try {
      setFetching(true);
      const response = await footerLogoApi.getFooterLogo(token);
      const logosData = Array.isArray(response.data) ? response.data : [response.data].filter(Boolean);
      setLogos(logosData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch footer logo");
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
    // Logo image is required only when creating new logo
    if (!selectedImage && !isEditing) {
      toast.error("Logo image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentLogo(null);
    setFormData({
      description: "",
      isActive: true,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (logo) => {
    setIsEditing(true);
    setCurrentLogo(logo);
    setFormData({
      description: logo.description || "",
      isActive: logo.isActive !== undefined ? logo.isActive : true,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (logo.logo) {
      setImagePreview(logo.logo);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentLogo(null);
    setFormData({
      description: "",
      isActive: true,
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
      form.append("description", formData.description.trim());
      form.append("isActive", formData.isActive);

      // Append logo only if a new image was selected
      if (selectedImage) {
        form.append("logo", selectedImage);
      }

      if (isEditing && currentLogo) {
        // Update existing logo
        await footerLogoApi.updateFooterLogo(currentLogo._id, form, token);
        toast.success("Footer Logo updated successfully");
      } else {
        // Create new logo
        await footerLogoApi.createFooterLogo(form, token);
        toast.success("Footer Logo created successfully");
      }

      // Refresh logos list
      await fetchLogos();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save footer logo");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (logo) => {
    if (!window.confirm("Are you sure you want to delete this Footer Logo?")) {
      return;
    }

    try {
      setLoading(true);
      await footerLogoApi.deleteFooterLogo(logo._id, token);
      toast.success("Footer Logo deleted successfully");
      await fetchLogos();
    } catch (error) {
      toast.error(error.message || "Failed to delete footer logo");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (logo) => {
    try {
      setLoading(true);
      const newStatus = !logo.isActive;

      // Create FormData for update
      const form = new FormData();
      form.append("isActive", newStatus);
      if (logo.description) {
        form.append("description", logo.description);
      }

      await footerLogoApi.updateFooterLogo(logo._id, form, token);
      toast.success(
        `Footer Logo ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchLogos();
    } catch (error) {
      toast.error(error.message || "Failed to toggle footer logo status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const logoCountLabel = logos.length === 1 ? "1 Logo" : `${logos.length} Logos`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Footer Logo
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {logoCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage footer logo</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Logo
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading footer logo...</p>
        </div>
      ) : logos.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No footer logo yet. Create one to get started.</p>
        </div>
      ) : (
        /* Logos List */
        <div className="space-y-4">
          {logos.map((logo) => (
            <div
              key={logo._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Logo Preview */}
                {logo.logo && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={logo.logo}
                      alt="Footer Logo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      {logo.description && (
                        <p className="text-sm text-slate-600 break-words">
                          {logo.description}
                        </p>
                      )}
                      <div className="mt-3">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                            logo.isActive
                              ? "bg-green-50 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {logo.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(logo)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(logo)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      logo.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {logo.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(logo)}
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
                  {isEditing ? "Edit Footer Logo" : "Create Footer Logo"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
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
                    placeholder="Enter logo description"
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                {/* Logo Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Logo Image {!isEditing && "(Required)"}{" "}
                    <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="relative h-48 w-full rounded-lg border border-slate-300 overflow-hidden bg-slate-100">
                        <img
                          src={imagePreview}
                          alt="Logo preview"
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
                          {selectedImage ? selectedImage.name : "Choose logo image"}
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
                    {loading ? "Saving..." : isEditing ? "Update Logo" : "Create Logo"}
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

export default FooterLogo;
