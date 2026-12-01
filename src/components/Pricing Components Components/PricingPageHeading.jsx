import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as pricingPageHeadingApi from "../../services/Pricing services/PricingPageHeading.Service";
import { toast } from "../../utils/toast";

const PricingPageHeading = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [headingRecord, setHeadingRecord] = useState(null);
  const [isCreating, setIsCreating] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    eyebrowText: "",
    heading: "",
    highlightedText: "",
    description: "",
    isActive: true,
  });

  // Fetch existing heading on mount
  useEffect(() => {
    if (token) {
      fetchHeading();
    }
  }, [token]);

  const fetchHeading = async () => {
    try {
      setFetching(true);
      const response = await pricingPageHeadingApi.getPricingPageHeading(token);
      
      if (response.success && response.data) {
        setHeadingRecord(response.data);
        setFormData({
          eyebrowText: response.data.eyebrowText || "",
          heading: response.data.heading || "",
          highlightedText: response.data.highlightedText || "",
          description: response.data.description || "",
          isActive: response.data.isActive !== undefined ? response.data.isActive : true,
        });
        setIsCreating(false);
      } else {
        // No record exists
        setHeadingRecord(null);
        setFormData({
          eyebrowText: "",
          heading: "",
          highlightedText: "",
          description: "",
          isActive: true,
        });
        setIsCreating(true);
      }
    } catch (error) {
      // 404 is expected when no record exists
      setHeadingRecord(null);
      setFormData({
        eyebrowText: "",
        heading: "",
        highlightedText: "",
        description: "",
        isActive: true,
      });
      setIsCreating(true);
    } finally {
      setFetching(false);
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
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        eyebrowText: formData.eyebrowText.trim(),
        heading: formData.heading.trim(),
        highlightedText: formData.highlightedText.trim(),
        description: formData.description.trim(),
        isActive: formData.isActive,
      };

      if (isCreating) {
        // Create new heading
        const response = await pricingPageHeadingApi.createPricingPageHeading(payload, token);
        if (response.data) {
          setHeadingRecord(response.data);
          setFormData({
            eyebrowText: response.data.eyebrowText || "",
            heading: response.data.heading || "",
            highlightedText: response.data.highlightedText || "",
            description: response.data.description || "",
            isActive: response.data.isActive !== undefined ? response.data.isActive : true,
          });
          setIsCreating(false);
          toast.success("Pricing Page Heading created successfully");
        }
      } else {
        // Update existing heading
        const response = await pricingPageHeadingApi.updatePricingPageHeading(payload, token);
        if (response.data) {
          setHeadingRecord(response.data);
          setFormData({
            eyebrowText: response.data.eyebrowText || "",
            heading: response.data.heading || "",
            highlightedText: response.data.highlightedText || "",
            description: response.data.description || "",
            isActive: response.data.isActive !== undefined ? response.data.isActive : true,
          });
          toast.success("Pricing Page Heading updated successfully");
        }
      }
    } catch (error) {
      // Check if error is 409 (duplicate) on create
      if (error.message.includes("already exists")) {
        toast.error("Pricing Page Heading already exists. Please refresh and update instead.");
        await fetchHeading();
      } else {
        toast.error(error.message || "Failed to save pricing page heading");
      }
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="space-y-8 p-6">
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading Pricing Page Heading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Feature Page Heading
          </h1>
          <p className="mt-2 text-slate-600">Manage the main heading and description for your pricing page</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          {/* Eyebrow Text */}
          <div className="mb-6">
            <label htmlFor="eyebrowText" className="block text-sm font-medium text-slate-700">
              Eyebrow Text (Optional)
            </label>
            <input
              type="text"
              id="eyebrowText"
              name="eyebrowText"
              value={formData.eyebrowText}
              onChange={handleInputChange}
              placeholder="e.g., Transparent Pricing"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Heading */}
          <div className="mb-6">
            <label htmlFor="heading" className="block text-sm font-medium text-slate-700">
              Heading <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="heading"
              name="heading"
              value={formData.heading}
              onChange={handleInputChange}
              placeholder="e.g., Simple, Transparent Pricing"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Highlighted Text */}
          <div className="mb-6">
            <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
              Highlighted Text (Optional)
            </label>
            <input
              type="text"
              id="highlightedText"
              name="highlightedText"
              value={formData.highlightedText}
              onChange={handleInputChange}
              placeholder="e.g., that scales with your business"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter a detailed description for the pricing page"
              rows={4}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              required
            />
          </div>

          {/* Active Status */}
          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={formData.isActive}
              onChange={handleInputChange}
              className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-slate-700">
              Active
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Heading"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PricingPageHeading;
