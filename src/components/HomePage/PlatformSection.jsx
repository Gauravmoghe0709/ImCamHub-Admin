import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as platformApi from "../../services/Homepage services/homePlatformSectionApi";
import { toast } from "../../utils/toast";
import { Upload } from "lucide-react";

const PlatformSection = () => {
  const { token } = useAuth();
  const [currentSection, setCurrentSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    heading: "",
    highlightedText: "",
    description: "",
    isActive: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing platform section on mount
  useEffect(() => {
    if (token) {
      fetchPlatformSection();
    }
  }, [token]);

  const fetchPlatformSection = async () => {
    try {
      setFetching(true);
      const response = await platformApi.getAllPlatformSections(token);
      const sections = response.data || [];
      
      if (sections.length > 0) {
        // Use the first (and typically only) section
        const section = sections[0];
        setCurrentSection(section);
        setFormData({
          heading: section.heading || "",
          highlightedText: section.highlightedText || "",
          description: section.description || "",
          isActive: section.isActive || true,
        });
        // Show existing image as preview
        if (section.dashboardImage) {
          setImagePreview(section.dashboardImage);
        }
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch platform section");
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
        toast.error("Invalid image format");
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
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    // Image is required only when creating a new section
    if (!selectedImage && !currentSection) {
      toast.error("Image is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Create FormData
      const form = new FormData();
      form.append("heading", formData.heading.trim());
      form.append("highlightedText", formData.highlightedText.trim());
      form.append("description", formData.description.trim());
      form.append("isActive", formData.isActive);

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("dashboardImage", selectedImage);
      }

      let response;
      if (currentSection) {
        // Update existing section
        response = await platformApi.updatePlatformSection(currentSection._id, form, token);
        toast.success("Platform section updated successfully");
        // Keep form populated with updated values
        setCurrentSection(response.data);
      } else {
        // Create new section
        response = await platformApi.createPlatformSection(form, token);
        toast.success("Platform section created successfully");
        // Set the newly created section and keep form populated
        setCurrentSection(response.data);
      }

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save platform section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Platform Section</h1>
        <p className="mt-2 text-slate-600">Manage the platform section content</p>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-32 items-center justify-center">
          <p className="text-slate-600">Loading platform section...</p>
        </div>
      ) : (
        /* Form Section */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            {currentSection ? "Edit Platform Section" : "Create Platform Section"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Heading */}
            <div>
              <label htmlFor="heading" className="block text-sm font-medium text-slate-700">
                Heading (Optional)
              </label>
              <input
                type="text"
                id="heading"
                name="heading"
                value={formData.heading}
                onChange={handleInputChange}
                placeholder="Enter platform section heading"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Highlighted Text */}
            <div>
              <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
                Highlighted Text (Optional)
              </label>
              <input
                type="text"
                id="highlightedText"
                name="highlightedText"
                value={formData.highlightedText}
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
                placeholder="Enter platform section description"
                rows={4}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Platform Image {!currentSection && "(Required)"} <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                  >
                    <Upload size={16} />
                    Choose Image
                  </button>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleImageSelect}
                    className="hidden"
                    disabled={loading}
                  />
                  {selectedImage && (
                    <button
                      type="button"
                      onClick={clearImagePreview}
                      className="text-sm text-red-600 hover:text-red-700 transition-colors"
                    >
                      Clear Image
                    </button>
                  )}
                </div>

                {/* Image Preview - Inline */}
                {imagePreview && (
                  <div className="rounded-lg border border-slate-300 overflow-hidden bg-slate-50">
                    <img
                      src={imagePreview}
                      alt="Platform image preview"
                      className="w-full max-h-64 object-contain"
                    />
                  </div>
                )}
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
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : currentSection ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PlatformSection;
