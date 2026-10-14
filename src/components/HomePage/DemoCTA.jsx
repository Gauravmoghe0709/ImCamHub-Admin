import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as demoCtaApi from "../../services/Homepage services/homeDemoCtaApi";
import { toast } from "../../utils/toast";
import { Upload, Trash2 } from "lucide-react";

const DemoCTA = () => {
  const { token } = useAuth();
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    heading: "",
    highlightedText: "",
    description: "",
    ctaButton: "",
    ctaLink: "",
    isActive: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const imageInputRef = useRef(null);

  // Fetch existing demo CTA sections on mount
  useEffect(() => {
    if (token) {
      fetchDemoCtaSections();
    }
  }, [token]);

  const fetchDemoCtaSections = async () => {
    try {
      setFetching(true);
      const response = await demoCtaApi.getAllDemoCtaSections(token);
      const sectionsData = response.data || [];
      setSections(sectionsData);

      if (sectionsData.length > 0) {
        // Use the first section for editing
        const section = sectionsData[0];
        setCurrentSection(section);
        setFormData({
          heading: section.heading || "",
          highlightedText: section.highlightedText || "",
          description: section.description || "",
          ctaButton: section.ctaButton || "",
          ctaLink: section.ctaLink || "",
          isActive: section.isActive !== undefined ? section.isActive : true,
        });
        // Show existing background image as preview
        if (section.backgroundImage) {
          setImagePreview(section.backgroundImage);
        }
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch demo CTA sections");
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
    if (!formData.heading.trim()) {
      toast.error("Heading is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!formData.ctaButton.trim()) {
      toast.error("CTA Button text is required");
      return false;
    }
    if (!formData.ctaLink.trim()) {
      toast.error("CTA Link is required");
      return false;
    }
    // Background image is required only when creating a new section
    if (!selectedImage && !currentSection) {
      toast.error("Background image is required");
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

      // Create FormData for multipart upload
      const form = new FormData();
      form.append("heading", formData.heading.trim());
      form.append("highlightedText", formData.highlightedText.trim());
      form.append("description", formData.description.trim());
      form.append("ctaButton", formData.ctaButton.trim());
      form.append("ctaLink", formData.ctaLink.trim());
      form.append("isActive", formData.isActive);

      // Append background image only if a new image was selected
      if (selectedImage) {
        form.append("backgroundImage", selectedImage);
      }

      let response;
      if (currentSection) {
        // Update existing section
        response = await demoCtaApi.updateDemoCtaSection(currentSection._id, form, token);
        toast.success("Demo CTA section updated successfully");
      } else {
        // Create new section
        response = await demoCtaApi.createDemoCtaSection(form, token);
        toast.success("Demo CTA section created successfully");
      }

      // Update current section with response data
      setCurrentSection(response.data);
      setSections([response.data]);

      // Clear selected image and file input after successful submission
      setSelectedImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save demo CTA section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentSection) return;

    if (!window.confirm("Are you sure you want to delete this Demo CTA section?")) {
      return;
    }

    try {
      setLoading(true);
      await demoCtaApi.deleteDemoCtaSection(currentSection._id, token);
      toast.success("Demo CTA section deleted successfully");
      setCurrentSection(null);
      setSections([]);
      setFormData({
        heading: "",
        highlightedText: "",
        description: "",
        ctaButton: "",
        ctaLink: "",
        isActive: true,
      });
      setImagePreview(null);
      setSelectedImage(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete demo CTA section");
      console.error("Delete error:", error);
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
            <h1 className="text-3xl font-bold text-slate-900">Demo CTA Section</h1>
            <p className="mt-2 text-slate-600">Manage the demo CTA section content and background image</p>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading demo CTA section...</p>
        </div>
      ) : (
        /* Form Section */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            {currentSection ? "Edit Demo CTA Section" : "Create Demo CTA Section"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="Enter description"
                rows={4}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* CTA Button Text */}
            <div>
              <label htmlFor="ctaButton" className="block text-sm font-medium text-slate-700">
                CTA Button Text (Required)
              </label>
              <input
                type="text"
                id="ctaButton"
                name="ctaButton"
                value={formData.ctaButton}
                onChange={handleInputChange}
                placeholder="Enter button text (e.g. Book a Demo)"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* CTA Link */}
            <div>
              <label htmlFor="ctaLink" className="block text-sm font-medium text-slate-700">
                CTA Link (Required)
              </label>
              <input
                type="text"
                id="ctaLink"
                name="ctaLink"
                value={formData.ctaLink}
                onChange={handleInputChange}
                placeholder="Enter link URL"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* Background Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Background Image {!currentSection && "(Required)"}{" "}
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
                {loading ? "Saving..." : currentSection ? "Update Section" : "Create Section"}
              </button>
              {currentSection && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={loading}
                  className="flex-1 rounded-lg border border-red-300 px-4 py-2 font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Delete
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default DemoCTA;
