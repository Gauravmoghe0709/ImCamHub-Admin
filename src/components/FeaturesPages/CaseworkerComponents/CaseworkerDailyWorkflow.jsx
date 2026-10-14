import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as caseworkerDailyWorkflowApi from "../../../services/FeaturesPage servicee/CaseworkerPortal services/caseworkerDailyWorkflowApi";
import { toast } from "../../../utils/toast";
import { Upload, Trash2, Edit2, X } from "lucide-react";

const CaseworkerDailyWorkflow = () => {
  const { token } = useAuth();
  const [workflows, setWorkflows] = useState([]);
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
    features: [],
    is_active: true,
  });

  const [featureInput, setFeatureInput] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentWorkflow, setCurrentWorkflow] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing workflows on mount
  useEffect(() => {
    if (token) {
      fetchWorkflows();
    }
  }, [token]);

  const fetchWorkflows = async () => {
    try {
      setFetching(true);
      const response = await caseworkerDailyWorkflowApi.getAllCaseworkerDailyWorkflows(token);
      const workflowsData = response.data || [];
      setWorkflows(workflowsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch caseworker daily workflows");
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

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...prev.features, featureInput.trim()],
      }));
      setFeatureInput("");
    }
  };

  const handleRemoveFeature = (index) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    if (!formData.badge_text.trim()) {
      toast.error("Badge Text is required");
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
    if (!formData.secondary_description.trim()) {
      toast.error("Secondary Description is required");
      return false;
    }
    if (formData.features.length === 0) {
      toast.error("At least one feature is required");
      return false;
    }
    // Section image is required only when creating new workflow
    if (!selectedImage && !isEditing) {
      toast.error("Section image is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentWorkflow(null);
    setFormData({
      badge_text: "",
      heading: "",
      description: "",
      secondary_description: "",
      features: [],
      is_active: true,
    });
    setFeatureInput("");
    setSelectedImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleOpenEditModal = (workflow) => {
    setIsEditing(true);
    setCurrentWorkflow(workflow);
    setFormData({
      badge_text: workflow.badge_text || "",
      heading: workflow.heading || "",
      description: workflow.description || "",
      secondary_description: workflow.secondary_description || "",
      features: workflow.features || [],
      is_active: workflow.is_active !== undefined ? workflow.is_active : true,
    });
    setFeatureInput("");
    setSelectedImage(null);
    // Show existing image as preview
    if (workflow.section_image) {
      setImagePreview(workflow.section_image);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentWorkflow(null);
    setFormData({
      badge_text: "",
      heading: "",
      description: "",
      secondary_description: "",
      features: [],
      is_active: true,
    });
    setFeatureInput("");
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
      form.append("secondary_description", formData.secondary_description.trim());
      form.append("features", JSON.stringify(formData.features));
      form.append("is_active", formData.is_active);

      // Append section_image only if a new image was selected
      if (selectedImage) {
        form.append("section_image", selectedImage);
      }

      let response;
      if (isEditing && currentWorkflow) {
        // Update existing workflow
        response = await caseworkerDailyWorkflowApi.updateCaseworkerDailyWorkflow(
          currentWorkflow._id,
          form,
          token
        );
        toast.success("Caseworker Daily Workflow updated successfully");
      } else {
        // Create new workflow
        response = await caseworkerDailyWorkflowApi.createCaseworkerDailyWorkflow(form, token);
        toast.success("Caseworker Daily Workflow created successfully");
      }

      // Refresh workflows list
      await fetchWorkflows();
      handleCloseModal();

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save caseworker daily workflow");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (workflow) => {
    if (!window.confirm("Are you sure you want to delete this Daily Workflow?")) {
      return;
    }

    try {
      setLoading(true);
      await caseworkerDailyWorkflowApi.deleteCaseworkerDailyWorkflow(workflow._id, token);
      toast.success("Caseworker Daily Workflow deleted successfully");
      await fetchWorkflows();
    } catch (error) {
      toast.error(error.message || "Failed to delete caseworker daily workflow");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (workflow) => {
    try {
      setLoading(true);
      const newStatus = !workflow.is_active;
      await caseworkerDailyWorkflowApi.toggleCaseworkerDailyWorkflowStatus(
        workflow._id,
        newStatus,
        token
      );
      toast.success(
        `Caseworker Daily Workflow ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchWorkflows();
    } catch (error) {
      toast.error(error.message || "Failed to toggle caseworker daily workflow status");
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
            <h1 className="text-3xl font-bold text-slate-900">Day in the Life Section</h1>
            <p className="mt-2 text-slate-600">Manage the caseworker daily workflow section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Workflow
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading caseworker daily workflows...</p>
        </div>
      ) : workflows.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No caseworker daily workflows yet. Create one to get started.</p>
        </div>
      ) : (
        /* Workflows List */
        <div className="space-y-4">
          {workflows.map((workflow) => (
            <div
              key={workflow._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                {workflow.section_image && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={workflow.section_image}
                      alt={workflow.heading}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 flex-shrink-0">
                      {workflow.badge_text}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 truncate">{workflow.heading}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{workflow.description}</p>
                  {workflow.secondary_description && (
                    <p className="mt-1 text-xs text-slate-500 line-clamp-1">{workflow.secondary_description}</p>
                  )}
                  {workflow.features && workflow.features.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {workflow.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                          {feature}
                        </span>
                      ))}
                      {workflow.features.length > 3 && (
                        <span className="inline-flex items-center text-xs text-slate-500">
                          +{workflow.features.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                  <div className="mt-3 flex items-center gap-4">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        workflow.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {workflow.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(workflow)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(workflow)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      workflow.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {workflow.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(workflow)}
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
                  {isEditing ? "Edit Daily Workflow" : "Create Daily Workflow"}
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
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Secondary Description */}
                <div>
                  <label htmlFor="secondary_description" className="block text-sm font-medium text-slate-700">
                    Secondary Description (Required)
                  </label>
                  <textarea
                    id="secondary_description"
                    name="secondary_description"
                    value={formData.secondary_description}
                    onChange={handleInputChange}
                    placeholder="Enter secondary description"
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Features */}
                <div>
                  <label htmlFor="feature_input" className="block text-sm font-medium text-slate-700">
                    Features (Required - At least 1)
                  </label>
                  <div className="mt-2 space-y-3">
                    {/* Feature Input */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="feature_input"
                        value={featureInput}
                        onChange={(e) => setFeatureInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddFeature();
                          }
                        }}
                        placeholder="Enter a feature and press Enter or click Add"
                        className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                      <button
                        type="button"
                        onClick={handleAddFeature}
                        className="rounded-lg bg-blue-100 px-4 py-2 font-medium text-blue-700 hover:bg-blue-200 transition-colors"
                      >
                        Add
                      </button>
                    </div>

                    {/* Features List */}
                    {formData.features.length > 0 && (
                      <div className="space-y-2">
                        {formData.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                          >
                            <span className="text-sm text-slate-900">{feature}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveFeature(index)}
                              className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
                              title="Remove feature"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Section Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Section Image {!isEditing && "(Required)"}{" "}
                    <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="relative h-48 w-full rounded-lg border border-slate-300 overflow-hidden bg-slate-100">
                        <img
                          src={imagePreview}
                          alt="Section preview"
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
                          {selectedImage ? selectedImage.name : "Choose section image"}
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
                    {loading ? "Saving..." : isEditing ? "Update Workflow" : "Create Workflow"}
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

export default CaseworkerDailyWorkflow;
