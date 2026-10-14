import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as adminDashboardIntroApi from "../../../services/FeaturesPage servicee/AdminDashboard services/adminDashboardIntroApi";
import { toast } from "../../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const AdminDashboardIntro = () => {
  const { token } = useAuth();
  const [intros, setIntros] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    heading: "",
    description1: "",
    description2: "",
    isActive: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentIntro, setCurrentIntro] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing intros on mount
  useEffect(() => {
    if (token) {
      fetchIntros();
    }
  }, [token]);

  const fetchIntros = async () => {
    try {
      setFetching(true);
      const response = await adminDashboardIntroApi.getAllAdminDashboardIntros(token);
      const introsData = response.data || [];
      setIntros(introsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch admin dashboard intros");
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
    if (!formData.badgeText.trim()) {
      toast.error("Badge Text is required");
      return false;
    }
    if (!formData.heading.trim()) {
      toast.error("Heading is required");
      return false;
    }
    if (!formData.description1.trim()) {
      toast.error("Description 1 is required");
      return false;
    }
    if (!formData.description2.trim()) {
      toast.error("Description 2 is required");
      return false;
    }
    // Image is required only when creating a new intro
    if (!selectedImage && !isEditing) {
      toast.error("Image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentIntro(null);
    setFormData({
      badgeText: "",
      heading: "",
      description1: "",
      description2: "",
      isActive: true,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (intro) => {
    setIsEditing(true);
    setCurrentIntro(intro);
    setFormData({
      badgeText: intro.badgeText || "",
      heading: intro.heading || "",
      description1: intro.description1 || "",
      description2: intro.description2 || "",
      isActive: intro.isActive !== undefined ? intro.isActive : true,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (intro.image) {
      setImagePreview(intro.image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentIntro(null);
    setFormData({
      badgeText: "",
      heading: "",
      description1: "",
      description2: "",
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
      form.append("badgeText", formData.badgeText.trim());
      form.append("heading", formData.heading.trim());
      form.append("description1", formData.description1.trim());
      form.append("description2", formData.description2.trim());
      form.append("isActive", formData.isActive);

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("image", selectedImage);
      }

      let response;
      if (isEditing && currentIntro) {
        // Update existing intro
        response = await adminDashboardIntroApi.updateAdminDashboardIntro(
          currentIntro._id,
          form,
          token
        );
        toast.success("Admin Dashboard Intro updated successfully");
      } else {
        // Create new intro
        response = await adminDashboardIntroApi.createAdminDashboardIntro(form, token);
        toast.success("Admin Dashboard Intro created successfully");
      }

      // Refresh intros list
      await fetchIntros();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save admin dashboard intro");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (intro) => {
    if (!window.confirm("Are you sure you want to delete this Admin Dashboard Intro?")) {
      return;
    }

    try {
      setLoading(true);
      await adminDashboardIntroApi.deleteAdminDashboardIntro(intro._id, token);
      toast.success("Admin Dashboard Intro deleted successfully");
      await fetchIntros();
    } catch (error) {
      toast.error(error.message || "Failed to delete admin dashboard intro");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (intro) => {
    try {
      setLoading(true);
      const newStatus = !intro.isActive;
      await adminDashboardIntroApi.toggleAdminDashboardIntroStatus(
        intro._id,
        newStatus,
        token
      );
      toast.success(
        `Admin Dashboard Intro ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchIntros();
    } catch (error) {
      toast.error(error.message || "Failed to toggle admin dashboard intro status");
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
            <h1 className="text-3xl font-bold text-slate-900">Dashboard Intro</h1>
            <p className="mt-2 text-slate-600">Manage the admin dashboard intro section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Intro
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading admin dashboard intros...</p>
        </div>
      ) : intros.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No admin dashboard intros yet. Create one to get started.</p>
        </div>
      ) : (
        /* Intros List */
        <div className="space-y-4">
          {intros.map((intro) => (
            <div
              key={intro._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {intro.image && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={intro.image}
                      alt={intro.heading}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {intro.badgeText}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 truncate">
                    {intro.heading}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {intro.description1}
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        intro.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {intro.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(intro)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(intro)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      intro.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {intro.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(intro)}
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
                  {isEditing ? "Edit Admin Dashboard Intro" : "Create Admin Dashboard Intro"}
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

                {/* Description 1 */}
                <div>
                  <label htmlFor="description1" className="block text-sm font-medium text-slate-700">
                    Description 1 (Required)
                  </label>
                  <textarea
                    id="description1"
                    name="description1"
                    value={formData.description1}
                    onChange={handleInputChange}
                    placeholder="Enter first description"
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Description 2 */}
                <div>
                  <label htmlFor="description2" className="block text-sm font-medium text-slate-700">
                    Description 2 (Required)
                  </label>
                  <textarea
                    id="description2"
                    name="description2"
                    value={formData.description2}
                    onChange={handleInputChange}
                    placeholder="Enter second description"
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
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
                          alt="Preview"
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
                          {selectedImage ? selectedImage.name : "Choose image"}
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
                    {loading ? "Saving..." : isEditing ? "Update Intro" : "Create Intro"}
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

export default AdminDashboardIntro;
