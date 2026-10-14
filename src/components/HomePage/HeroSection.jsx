import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import * as heroApi from "../../services/Homepage services/homeHeroSectionApi";
import { toast } from "../../utils/toast";
import { Upload } from "lucide-react";

const HeroSection = () => {
  const { token } = useAuth();
  const [currentSection, setCurrentSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    heading: "",
    description: "",
    primaryButtonText: "",
    primaryButtonLink: "",
    secondaryButtonText: "",
    secondaryButtonLink: "",
    isActive: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // Fetch existing hero section on mount
  useEffect(() => {
    if (token) {
      fetchHeroSection();
    }
  }, [token]);

  const fetchHeroSection = async () => {
    try {
      setFetching(true);
      const response = await heroApi.getAllHeroSections(token);
      const sections = response.data || [];
      
      if (sections.length > 0) {
        // Use the first (and typically only) section
        const section = sections[0];
        setCurrentSection(section);
        setFormData({
          heading: section.heading || "",
          description: section.description || "",
          primaryButtonText: section.primaryButtonText || "",
          primaryButtonLink: section.primaryButtonLink || "",
          secondaryButtonText: section.secondaryButtonText || "",
          secondaryButtonLink: section.secondaryButtonLink || "",
          isActive: section.isActive || true,
        });
        // Show existing image as preview
        if (section.dashboardImage) {
          setImagePreview(section.dashboardImage);
        }
        // Show existing video as preview
        if (section.heroVideo) {
          setVideoPreview(section.heroVideo);
        }
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch hero section");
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
        toast.error("Invalid hero image format");
        if (imageInputRef.current) {
          imageInputRef.current.value = "";
        }
        return;
      }

      // Validate file size (5MB limit)
      const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
      if (file.size > MAX_IMAGE_SIZE) {
        toast.error("Hero image must be 5 MB or smaller");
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

  const handleVideoSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validVideoTypes = ["video/mp4", "video/webm", "video/quicktime"];
      if (!validVideoTypes.includes(file.type)) {
        toast.error("Please select a valid video file (MP4, WebM, or MOV)");
        if (videoInputRef.current) {
          videoInputRef.current.value = "";
        }
        return;
      }

      // Validate file size (50MB limit)
      const MAX_VIDEO_SIZE = 50 * 1024 * 1024;
      if (file.size > MAX_VIDEO_SIZE) {
        toast.error("Hero video must be 50 MB or smaller");
        if (videoInputRef.current) {
          videoInputRef.current.value = "";
        }
        return;
      }

      setSelectedVideo(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setVideoPreview(e.target.result);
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

  const clearVideoPreview = () => {
    setSelectedVideo(null);
    setVideoPreview(null);
    if (videoInputRef.current) {
      videoInputRef.current.value = "";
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
    if (!formData.primaryButtonText.trim()) {
      toast.error("Primary Button Text is required");
      return false;
    }
    if (!formData.primaryButtonLink.trim()) {
      toast.error("Primary Button Link is required");
      return false;
    }
    if (!formData.secondaryButtonText.trim()) {
      toast.error("Secondary Button Text is required");
      return false;
    }
    if (!formData.secondaryButtonLink.trim()) {
      toast.error("Secondary Button Link is required");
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
      form.append("description", formData.description.trim());
      form.append("primaryButtonText", formData.primaryButtonText.trim());
      form.append("primaryButtonLink", formData.primaryButtonLink.trim());
      form.append("secondaryButtonText", formData.secondaryButtonText.trim());
      form.append("secondaryButtonLink", formData.secondaryButtonLink.trim());
      form.append("isActive", formData.isActive);

      // Append image only if a new image was selected
      if (selectedImage) {
        form.append("dashboardImage", selectedImage);
      }

      // Append video only if a new video was selected
      if (selectedVideo) {
        form.append("heroVideo", selectedVideo);
      }

      let response;
      if (currentSection) {
        // Update existing section
        response = await heroApi.updateHeroSection(currentSection._id, form, token);
        toast.success("Hero section updated successfully");
        // Keep form populated with updated values
        setCurrentSection(response.data);
      } else {
        // Create new section
        response = await heroApi.createHeroSection(form, token);
        toast.success("Hero section created successfully");
        // Set the newly created section and keep form populated
        setCurrentSection(response.data);
      }

      // Clear selected image and video and file inputs after successful submission
      setSelectedImage(null);
      setSelectedVideo(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
      if (videoInputRef.current) {
        videoInputRef.current.value = "";
      }
    } catch (error) {
      toast.error(error.message || "Failed to save hero section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Hero Section</h1>
        <p className="mt-2 text-slate-600">Manage the hero section content</p>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-32 items-center justify-center">
          <p className="text-slate-600">Loading hero section...</p>
        </div>
      ) : (
        /* Form Section */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            {currentSection ? "Edit Hero Section" : "Create Hero Section"}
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
                placeholder="Enter hero section heading"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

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
                placeholder="Enter hero section description"
                rows={4}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Hero Image (Optional) <span className="text-xs text-slate-500">Maximum size: 5 MB</span>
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
                      alt="Hero image preview"
                      className="w-full max-h-64 object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Video Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Hero Video (Optional) <span className="text-xs text-slate-500">Maximum size: 50 MB</span>
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                  >
                    <Upload size={16} />
                    Choose Video
                  </button>
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={handleVideoSelect}
                    className="hidden"
                    disabled={loading}
                  />
                  {selectedVideo && (
                    <button
                      type="button"
                      onClick={clearVideoPreview}
                      className="text-sm text-red-600 hover:text-red-700 transition-colors"
                    >
                      Clear Video
                    </button>
                  )}
                </div>

                {/* Video Preview - Inline */}
                {videoPreview && (
                  <div className="rounded-lg border border-slate-300 overflow-hidden bg-slate-50">
                    <video
                      src={videoPreview}
                      controls
                      preload="metadata"
                      className="w-full max-h-64 bg-black"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Primary Button */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="primaryButtonText" className="block text-sm font-medium text-slate-700">
                  Primary Button Text (Required)
                </label>
                <input
                  type="text"
                  id="primaryButtonText"
                  name="primaryButtonText"
                  value={formData.primaryButtonText}
                  onChange={handleInputChange}
                  placeholder="e.g., Get Started"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="primaryButtonLink" className="block text-sm font-medium text-slate-700">
                  Primary Button Link (Required)
                </label>
                <input
                  type="text"
                  id="primaryButtonLink"
                  name="primaryButtonLink"
                  value={formData.primaryButtonLink}
                  onChange={handleInputChange}
                  placeholder="e.g., /demo"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
            </div>

            {/* Secondary Button */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="secondaryButtonText" className="block text-sm font-medium text-slate-700">
                  Secondary Button Text (Required)
                </label>
                <input
                  type="text"
                  id="secondaryButtonText"
                  name="secondaryButtonText"
                  value={formData.secondaryButtonText}
                  onChange={handleInputChange}
                  placeholder="e.g., Learn More"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="secondaryButtonLink" className="block text-sm font-medium text-slate-700">
                  Secondary Button Link (Required)
                </label>
                <input
                  type="text"
                  id="secondaryButtonLink"
                  name="secondaryButtonLink"
                  value={formData.secondaryButtonLink}
                  onChange={handleInputChange}
                  placeholder="e.g., /solutions"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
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

export default HeroSection;
