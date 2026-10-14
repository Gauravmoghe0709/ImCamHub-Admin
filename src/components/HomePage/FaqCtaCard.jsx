import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as faqApi from "../../services/Homepage services/homeFaqApi";
import { toast } from "../../utils/toast";

/**
 * Extracts relative path from a URL or returns the path as-is
 */
const extractRelativePath = (url) => {
  if (!url) return "";
  
  const trimmed = url.trim();
  
  // Already a relative path
  if (trimmed.startsWith("/")) {
    return trimmed;
  }
  
  // If it's a full URL, extract the path
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const urlObj = new URL(trimmed);
      return urlObj.pathname || "/";
    } catch {
      // If URL parsing fails, return as-is
      return trimmed;
    }
  }
  
  // Otherwise return as-is
  return trimmed;
};

/**
 * Normalizes a CTA link for form input
 */
const normalizeCtaLink = (link) => {
  if (!link || typeof link !== "string") return "";
  
  const trimmed = link.trim();
  
  // Already a relative path
  if (trimmed.startsWith("/")) {
    return trimmed.replace(/\/+/g, "/");
  }
  
  // Check if it's a full URL
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const url = new URL(trimmed);
      return url.pathname || "/";
    } catch {
      // If URL parsing fails, prepend /
      return "/" + trimmed;
    }
  }
  
  // Otherwise, prepend / to make it relative
  return "/" + trimmed;
};

/**
 * Validates that the CTA link is a relative path
 */
const validateCtaLink = (link) => {
  if (!link || !link.trim()) {
    return "CTA Link is required";
  }
  
  const trimmed = link.trim();
  
  // Check if it's a full external URL
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return "Please enter an internal path starting with /";
  }
  
  // Valid relative paths
  if (trimmed.startsWith("/")) {
    return null;
  }
  
  return "Please enter an internal path starting with /";
};

const FaqCtaCard = () => {
  const { token } = useAuth();
  const [cta, setCta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    email: "",
    phone: "",
    ctaText: "",
    ctaLink: "",
  });

  // Fetch CTA on mount
  useEffect(() => {
    if (token) {
      fetchCta();
    }
  }, [token]);

  const fetchCta = async () => {
    try {
      setFetching(true);
      const response = await faqApi.getFaqCta(token);
      const ctas = response.data ? (Array.isArray(response.data) ? response.data : [response.data]) : [];

      if (ctas.length > 0 || (response.data && !Array.isArray(response.data))) {
        const ctaData = Array.isArray(response.data) ? ctas[0] : response.data;
        setCta(ctaData);
        setFormData({
          title: ctaData.title || "",
          description: ctaData.description || "",
          email: ctaData.email || "",
          phone: ctaData.phone || "",
          ctaText: ctaData.ctaText || "",
          ctaLink: extractRelativePath(ctaData.ctaLink) || "",
        });
      }
    } catch (error) {
      // CTA may not exist yet
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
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
    if (!formData.email.trim()) {
      toast.error("Email is required");
      return false;
    }
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (!formData.phone.trim()) {
      toast.error("Phone is required");
      return false;
    }
    if (!formData.ctaText.trim()) {
      toast.error("CTA Text is required");
      return false;
    }
    
    // Validate CTA Link
    const ctaLinkError = validateCtaLink(formData.ctaLink);
    if (ctaLinkError) {
      toast.error(ctaLinkError);
      return false;
    }
    
    return true;
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        ctaText: formData.ctaText.trim(),
        ctaLink: normalizeCtaLink(formData.ctaLink),
      };

      if (cta) {
        // Update existing
        const response = await faqApi.updateFaqCta(cta._id, payload, token);
        setCta(response.data);
        toast.success("FAQ CTA updated successfully");
      } else {
        // Create new
        const response = await faqApi.createFaqCta(payload, token);
        setCta(response.data);
        toast.success("FAQ CTA created successfully");
      }

      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save FAQ CTA");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!cta) return;

    if (!window.confirm("Are you sure you want to delete this CTA?")) {
      return;
    }

    try {
      setLoading(true);
      await faqApi.deleteFaqCta(cta._id, token);
      toast.success("FAQ CTA deleted successfully");
      setCta(null);
      setFormData({
        title: "",
        description: "",
        email: "",
        phone: "",
        ctaText: "",
        ctaLink: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete FAQ CTA");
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
            <h1 className="text-3xl font-bold text-slate-900">FAQ CTA Card</h1>
            <p className="mt-2 text-slate-600">Manage the FAQ CTA card content</p>
          </div>
          <button
            onClick={handleOpenModal}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cta ? "Edit CTA" : "+ Add CTA"}
          </button>
        </div>
      </div>

      {/* Current CTA Display */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading FAQ CTA...</p>
        </div>
      ) : cta ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Title</p>
              <p className="text-sm text-slate-900">{cta.title}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Description</p>
              <p className="text-sm text-slate-900">{cta.description}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Email</p>
              <p className="text-sm text-slate-900">{cta.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Phone</p>
              <p className="text-sm text-slate-900">{cta.phone}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">CTA Text</p>
              <p className="text-sm text-slate-900">{cta.ctaText}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase mb-2">CTA Link</p>
              <p className="text-sm text-slate-900 break-all">{cta.ctaLink}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-6 border-t border-slate-200">
            <button
              onClick={handleOpenModal}
              disabled={loading}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 rounded-lg border border-red-300 px-4 py-2 font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-slate-600">No FAQ CTA found. Create one to get started.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-lg bg-white p-6 shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              {cta ? "Edit FAQ CTA" : "Create FAQ CTA"}
            </h2>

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

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email (Required)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                  Phone (Required)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* CTA Text */}
              <div>
                <label htmlFor="ctaText" className="block text-sm font-medium text-slate-700">
                  CTA Text (Required)
                </label>
                <input
                  type="text"
                  id="ctaText"
                  name="ctaText"
                  value={formData.ctaText}
                  onChange={handleInputChange}
                  placeholder="Enter CTA button text"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* CTA Link */}
              <div>
                <label htmlFor="ctaLink" className="block text-sm font-medium text-slate-700">
                  CTA Link (Required)
                </label>
                <p className="text-xs text-slate-500 mt-1 mb-2">
                  Enter internal page path, e.g. /book-demo
                </p>
                <input
                  type="text"
                  id="ctaLink"
                  name="ctaLink"
                  value={formData.ctaLink}
                  onChange={handleInputChange}
                  placeholder="/book-demo"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                  {loading ? "Saving..." : cta ? "Update CTA" : "Create CTA"}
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
      )}
    </div>
  );
};

export default FaqCtaCard;
