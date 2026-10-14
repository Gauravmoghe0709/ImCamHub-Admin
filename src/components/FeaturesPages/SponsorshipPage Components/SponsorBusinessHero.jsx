import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as sponsorBusinessHeroApi from "../../../services/FeaturesPage servicee/SponsorshipPage services/sponsorBusinessHeroApi";
import { toast } from "../../../utils/toast";
import { Upload, Trash2, Edit2 } from "lucide-react";

const SponsorBusinessHero = () => {
  const { token } = useAuth();
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    isActive: true,
    sortOrder: 1,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentHero, setCurrentHero] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing heroes on mount
  useEffect(() => {
    if (token) {
      fetchHeroes();
    }
  }, [token]);

  const fetchHeroes = async () => {
    try {
      setFetching(true);
      const response = await sponsorBusinessHeroApi.getAllSponsorBusinessHeroes(token);
      const heroesData = response.data || [];
      setHeroes(heroesData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch sponsor business heroes");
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
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    // Background image is required only when creating a new hero
    if (!selectedImage && !isEditing) {
      toast.error("Background image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentHero(null);
    setFormData({
      title: "",
      description: "",
      isActive: true,
      sortOrder: 1,
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (hero) => {
    setIsEditing(true);
    setCurrentHero(hero);
    setFormData({
      title: hero.title || "",
      description: hero.description || "",
      isActive: hero.isActive !== undefined ? hero.isActive : true,
      sortOrder: hero.sortOrder || 1,
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (hero.backgroundImage) {
      setImagePreview(hero.backgroundImage);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentHero(null);
    setFormData({
      title: "",
      description: "",
      isActive: true,
      sortOrder: 1,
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
      form.append("title", formData.title.trim());
      form.append("description", formData.description.trim());
      form.append("isActive", formData.isActive);
      form.append("sortOrder", formData.sortOrder);

      // Append dashboard image only if a new image was selected
      if (selectedImage) {
        form.append("dashboardImage", selectedImage);
      }

      let response;
      if (isEditing && currentHero) {
        // Update existing hero
        response = await sponsorBusinessHeroApi.updateSponsorBusinessHero(
          currentHero._id,
          form,
          token
        );
        toast.success("Sponsor Business Hero updated successfully");
      } else {
        // Create new hero
        response = await sponsorBusinessHeroApi.createSponsorBusinessHero(form, token);
        toast.success("Sponsor Business Hero created successfully");
      }

      // Refresh heroes list
      await fetchHeroes();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save sponsor business hero");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (hero) => {
    if (!window.confirm("Are you sure you want to delete this Sponsor Business Hero?")) {
      return;
    }

    try {
      setLoading(true);
      await sponsorBusinessHeroApi.deleteSponsorBusinessHero(hero._id, token);
      toast.success("Sponsor Business Hero deleted successfully");
      await fetchHeroes();
    } catch (error) {
      toast.error(error.message || "Failed to delete sponsor business hero");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (hero) => {
    try {
      setLoading(true);
      const newStatus = !hero.isActive;
      await sponsorBusinessHeroApi.toggleSponsorBusinessHeroStatus(
        hero._id,
        newStatus,
        token
      );
      toast.success(
        `Sponsor Business Hero ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchHeroes();
    } catch (error) {
      toast.error(error.message || "Failed to toggle sponsor business hero status");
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
            <h1 className="text-3xl font-bold text-slate-900">Sponsor Business Hero</h1>
            <p className="mt-2 text-slate-600">Manage the sponsor business hero section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Hero
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading sponsor business heroes...</p>
        </div>
      ) : heroes.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No sponsor business heroes yet. Create one to get started.</p>
        </div>
      ) : (
        /* Heroes List */
        <div className="space-y-4">
          {heroes.map((hero) => (
            <div
              key={hero._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {hero.backgroundImage && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={hero.backgroundImage}
                      alt={hero.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 truncate">{hero.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{hero.description}</p>
                  <div className="mt-3 flex items-center gap-4">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        hero.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {hero.isActive ? "Active" : "Inactive"}
                    </span>
                    {/* Sort Order */}
                    <span className="text-xs text-slate-500">
                      Sort Order: {hero.sortOrder}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(hero)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(hero)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      hero.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {hero.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(hero)}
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
                  {isEditing ? "Edit Sponsor Business Hero" : "Create Sponsor Business Hero"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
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

                {/* Sort Order */}
                <div>
                  <label htmlFor="sortOrder" className="block text-sm font-medium text-slate-700">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    id="sortOrder"
                    name="sortOrder"
                    value={formData.sortOrder}
                    onChange={handleInputChange}
                    placeholder="Enter sort order"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                    {loading ? "Saving..." : isEditing ? "Update Hero" : "Create Hero"}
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

export default SponsorBusinessHero;
