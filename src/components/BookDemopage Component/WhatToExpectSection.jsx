import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as whatToExpectApi from "../../services/BookDemopage services/whatToExpectApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const WhatToExpectSection = () => {
  const { token } = useAuth();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const imageInputRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Fetch record on mount
  useEffect(() => {
    if (token) {
      fetchRecord();
    }
  }, [token]);

  const fetchRecord = async () => {
    try {
      setFetching(true);
      const response = await whatToExpectApi.getWhatToExpect(token);
      if (response.data) {
        setRecord(response.data);
        setFormData({
          title: response.data.title || "",
          description: response.data.description || "",
        });
      } else {
        setRecord(null);
      }
    } catch (error) {
      // Treat 400 and 404 as "record not found" - which is expected for empty singleton
      if (error.status === 400 || error.status === 404 || error.message.includes("not found")) {
        setRecord(null);
      } else {
        console.error("Fetch error:", error);
      }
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
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!selectedImage && !isEditing) {
      toast.error("Image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      title: "",
      description: "",
    });
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!record) return;
    setIsEditing(true);
    setFormData({
      title: record.title || "",
      description: record.description || "",
    });
    setSelectedImage(null);
    // Show existing image as preview
    if (record.image) {
      setImagePreview(record.image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormData({
      title: "",
      description: "",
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

    // Prevent duplicate creation if record already exists
    if (!isEditing && record) {
      toast.error("What To Expect section already exists");
      return;
    }

    try {
      setLoading(true);

      const form = new FormData();
      form.append("title", formData.title.trim());
      form.append("description", formData.description.trim());

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("image", selectedImage);
      }

      let response;
      if (isEditing && record) {
        // Update existing record
        response = await whatToExpectApi.updateWhatToExpect(
          record._id,
          form,
          token
        );
        toast.success("What To Expect section updated successfully");
      } else {
        // Create new record
        response = await whatToExpectApi.createWhatToExpect(
          form,
          token
        );
        toast.success("What To Expect section created successfully");
      }

      // Update record
      setRecord(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save what to expect section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!record) return;

    if (!window.confirm("Are you sure you want to delete this What To Expect section?")) {
      return;
    }

    try {
      setLoading(true);
      await whatToExpectApi.deleteWhatToExpect(record._id, token);
      toast.success("What To Expect section deleted successfully");
      setRecord(null);
      setFormData({
        title: "",
        description: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete what to expect section");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6 border-b border-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">What To Expect</h2>
          <p className="mt-1 text-sm text-slate-600">Manage what to expect section content</p>
        </div>
        {!record && (
          <button
            onClick={handleOpenCreateModal}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add
          </button>
        )}
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-32 items-center justify-center">
          <p className="text-slate-600">Loading what to expect section...</p>
        </div>
      ) : record ? (
        /* Record Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Image */}
            {record.image && (
              <div className="flex items-center justify-center">
                <img
                  src={record.image}
                  alt={record.title}
                  className="max-h-64 w-full rounded-lg object-cover"
                />
              </div>
            )}
            {/* Content */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{record.title}</h3>
                <p className="mt-3 text-sm text-slate-600 whitespace-pre-wrap">{record.description}</p>
              </div>
              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={handleOpenEditModal}
                  disabled={loading}
                  className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Edit"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No what to expect content found.</p>
          <button
            onClick={handleOpenCreateModal}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add
          </button>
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
                  {isEditing ? "Edit What To Expect" : "Create What To Expect"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload */}
                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-slate-700">
                    Image {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  {imagePreview && (
                    <div className="mt-2 mb-3 relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-h-40 max-w-full rounded-lg border border-slate-300"
                      />
                      <button
                        type="button"
                        onClick={clearImagePreview}
                        className="absolute top-1 right-1 rounded-full bg-red-500 text-white p-1 hover:bg-red-600"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                  <label
                    htmlFor="image"
                    className="mt-2 flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 hover:border-slate-400 hover:bg-slate-100 transition-colors"
                  >
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-700">
                        {selectedImage ? "Change image" : "Click to upload or drag and drop"}
                      </p>
                      <p className="text-xs text-slate-600">PNG, JPG, WebP, GIF up to 5MB</p>
                    </div>
                    <input
                      type="file"
                      id="image"
                      ref={imageInputRef}
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                  </label>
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

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Saving..." : isEditing ? "Update" : "Create"}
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

export default WhatToExpectSection;
