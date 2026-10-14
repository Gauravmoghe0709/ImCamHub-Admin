import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as solutionsPageSectionApi from "../../services/Solutionspage services/solutionsPageSectionApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2, Edit2, Plus, X } from "lucide-react";

const SolutionsPageSection = () => {
  const { token } = useAuth();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    badge_text: "",
    title: "",
    highlighted_title: "",
    description: "",
    is_active: true,
    display_order: 1,
    stats: [],
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentSection, setCurrentSection] = useState(null);
  const imageInputRef = useRef(null);

  // Stats form state
  const [newStat, setNewStat] = useState({
    value: "",
    label: "",
    display_order: 1,
    is_active: true,
  });

  // Fetch existing sections on mount
  useEffect(() => {
    if (token) {
      fetchSections();
    }
  }, [token]);

  const fetchSections = async () => {
    try {
      setFetching(true);
      const response = await solutionsPageSectionApi.getAllSolutionsPageSections(token);
      const sectionsData = response.data || [];
      setSections(sectionsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch solutions page sections");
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

  const handleStatInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewStat((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addStat = () => {
    if (!newStat.value.trim()) {
      toast.error("Stat value is required");
      return;
    }
    if (!newStat.label.trim()) {
      toast.error("Stat label is required");
      return;
    }
    if (newStat.display_order === "" || newStat.display_order === null) {
      toast.error("Display order is required");
      return;
    }

    const stat = {
      value: newStat.value.trim(),
      label: newStat.label.trim(),
      display_order: parseInt(newStat.display_order, 10),
      is_active: newStat.is_active,
    };

    setFormData((prev) => ({
      ...prev,
      stats: [...prev.stats, stat],
    }));

    // Reset new stat form
    setNewStat({
      value: "",
      label: "",
      display_order: (formData.stats.length + 1),
      is_active: true,
    });
  };

  const removeStat = (index) => {
    setFormData((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== index),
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
    if (formData.display_order === "" || formData.display_order === null) {
      toast.error("Display Order is required");
      return false;
    }
    if (!Number.isInteger(Number(formData.display_order))) {
      toast.error("Display Order must be an integer");
      return false;
    }
    if (formData.stats.length === 0) {
      toast.error("At least one stat is required");
      return false;
    }
    // Background image is required only when creating new section
    if (!selectedImage && !isEditing) {
      toast.error("Background image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentSection(null);
    setFormData({
      badge_text: "",
      title: "",
      highlighted_title: "",
      description: "",
      is_active: true,
      display_order: 1,
      stats: [],
    });
    setSelectedImage(null);
    setImagePreview(null);
    setNewStat({
      value: "",
      label: "",
      display_order: 1,
      is_active: true,
    });
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (section) => {
    setIsEditing(true);
    setCurrentSection(section);
    setFormData({
      badge_text: section.badge_text || "",
      title: section.title || "",
      highlighted_title: section.highlighted_title || "",
      description: section.description || "",
      is_active: section.is_active !== undefined ? section.is_active : true,
      display_order: section.display_order || 1,
      stats: section.stats || [],
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (section.background_image) {
      setImagePreview(section.background_image);
    }
    setNewStat({
      value: "",
      label: "",
      display_order: (section.stats?.length || 0) + 1,
      is_active: true,
    });
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentSection(null);
    setFormData({
      badge_text: "",
      title: "",
      highlighted_title: "",
      description: "",
      is_active: true,
      display_order: 1,
      stats: [],
    });
    setSelectedImage(null);
    setImagePreview(null);
    setNewStat({
      value: "",
      label: "",
      display_order: 1,
      is_active: true,
    });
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
      if (formData.badge_text.trim()) {
        form.append("badge_text", formData.badge_text.trim());
      }
      if (formData.highlighted_title.trim()) {
        form.append("highlighted_title", formData.highlighted_title.trim());
      }
      form.append("is_active", formData.is_active);
      form.append("display_order", formData.display_order);
      // Stats as JSON string
      form.append("stats", JSON.stringify(formData.stats));

      // Append background image only if a new image was selected
      if (selectedImage) {
        form.append("backgroundImage", selectedImage);
      }

      let response;
      if (isEditing && currentSection) {
        // Update existing section
        response = await solutionsPageSectionApi.updateSolutionsPageSection(
          currentSection._id,
          form,
          token
        );
        toast.success("Solutions Page section updated successfully");
      } else {
        // Create new section
        response = await solutionsPageSectionApi.createSolutionsPageSection(form, token);
        toast.success("Solutions Page section created successfully");
      }

      // Refresh sections list
      await fetchSections();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save solutions page section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (section) => {
    if (!window.confirm("Are you sure you want to delete this Solutions Page section?")) {
      return;
    }

    try {
      setLoading(true);
      await solutionsPageSectionApi.deleteSolutionsPageSection(section._id, token);
      toast.success("Solutions Page section deleted successfully");
      await fetchSections();
    } catch (error) {
      toast.error(error.message || "Failed to delete solutions page section");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (section) => {
    try {
      setLoading(true);
      const newStatus = !section.is_active;
      await solutionsPageSectionApi.toggleSolutionsPageSectionStatus(
        section._id,
        newStatus,
        token
      );
      toast.success(
        `Solutions Page section ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchSections();
    } catch (error) {
      toast.error(error.message || "Failed to toggle solutions page section status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const sectionCountLabel = sections.length === 1 ? "1 Section" : `${sections.length} Sections`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Solutions Page Sections
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {sectionCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage solutions page sections with statistics</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Section
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading solutions page sections...</p>
        </div>
      ) : sections.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No solutions page sections yet. Create one to get started.</p>
        </div>
      ) : (
        /* Sections List */
        <div className="space-y-4">
          {sections.map((section) => (
            <div
              key={section._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {section.background_image && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={section.background_image}
                      alt={section.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Section Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      {section.badge_text && (
                        <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-2">
                          {section.badge_text}
                        </div>
                      )}
                      <h3 className="text-lg font-semibold text-slate-900 break-words">
                        {section.title}
                      </h3>
                      {section.highlighted_title && (
                        <p className="mt-1 text-sm font-medium text-blue-600">
                          {section.highlighted_title}
                        </p>
                      )}
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  {/* Stats Preview */}
                  {section.stats && section.stats.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {section.stats.map((stat, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            stat.is_active
                              ? "bg-green-50 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {stat.value} {stat.label}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Status and Display Order */}
                  <div className="mt-3 flex items-center gap-3 text-xs">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${
                        section.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {section.is_active ? "Active" : "Inactive"}
                    </span>
                    <span className="text-slate-500">
                      Order: {section.display_order}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(section)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(section)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      section.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {section.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(section)}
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
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit Solutions Page Section" : "Create Solutions Page Section"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Badge Text */}
                <div>
                  <label htmlFor="badge_text" className="block text-sm font-medium text-slate-700">
                    Badge Text (Optional)
                  </label>
                  <input
                    type="text"
                    id="badge_text"
                    name="badge_text"
                    value={formData.badge_text}
                    onChange={handleInputChange}
                    placeholder="Enter badge text"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                    placeholder="Enter section title"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Highlighted Title */}
                <div>
                  <label htmlFor="highlighted_title" className="block text-sm font-medium text-slate-700">
                    Highlighted Title (Optional)
                  </label>
                  <input
                    type="text"
                    id="highlighted_title"
                    name="highlighted_title"
                    value={formData.highlighted_title}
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
                    placeholder="Enter section description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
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

                {/* Display Order */}
                <div>
                  <label htmlFor="display_order" className="block text-sm font-medium text-slate-700">
                    Display Order (Required)
                  </label>
                  <input
                    type="number"
                    id="display_order"
                    name="display_order"
                    value={formData.display_order}
                    onChange={handleInputChange}
                    placeholder="Enter display order"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Stats Section */}
                <div className="space-y-4 border-t border-slate-200 pt-4">
                  <h3 className="text-lg font-semibold text-slate-900">Statistics (Required: At least 1)</h3>

                  {/* Current Stats */}
                  {formData.stats.length > 0 && (
                    <div className="space-y-2 bg-slate-50 rounded-lg p-4">
                      {formData.stats.map((stat, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-white rounded-lg p-3 border border-slate-200"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-slate-900">{stat.value}</p>
                            <p className="text-sm text-slate-600">{stat.label}</p>
                            <div className="mt-1 flex items-center gap-3 text-xs">
                              <span className="text-slate-500">Order: {stat.display_order}</span>
                              <span
                                className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium ${
                                  stat.is_active
                                    ? "bg-green-50 text-green-700"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {stat.is_active ? "Active" : "Inactive"}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeStat(index)}
                            disabled={loading}
                            className="ml-2 rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Remove stat"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Stat Form */}
                  <div className="space-y-3 border-t border-slate-200 pt-4">
                    <h4 className="text-sm font-medium text-slate-700">Add Statistic</h4>

                    {/* Stat Value */}
                    <input
                      type="text"
                      name="value"
                      value={newStat.value}
                      onChange={handleStatInputChange}
                      placeholder="Stat value (e.g., 500+)"
                      className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />

                    {/* Stat Label */}
                    <input
                      type="text"
                      name="label"
                      value={newStat.label}
                      onChange={handleStatInputChange}
                      placeholder="Stat label (e.g., Happy Clients)"
                      className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      {/* Stat Display Order */}
                      <input
                        type="number"
                        name="display_order"
                        value={newStat.display_order}
                        onChange={handleStatInputChange}
                        placeholder="Order"
                        className="rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />

                      {/* Stat Active */}
                      <label className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          name="is_active"
                          checked={newStat.is_active}
                          onChange={handleStatInputChange}
                          className="h-4 w-4 rounded border-slate-300 text-blue-600"
                        />
                        <span className="text-sm font-medium text-slate-700">Active</span>
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={addStat}
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2 font-medium text-blue-600 hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus size={16} />
                      Add Statistic
                    </button>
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
                    {loading ? "Saving..." : isEditing ? "Update Section" : "Create Section"}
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

export default SolutionsPageSection;
