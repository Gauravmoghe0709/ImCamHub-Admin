import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as problemSolutionApi from "../../services/Homepage services/homeProblemSolutionSectionApi";
import { toast } from "../../utils/toast";

const ProblemSolutionSection = () => {
  const { token } = useAuth();
  const [currentSection, setCurrentSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    badgeText: "",
    title: "",
    highlightedTitle: "",
    title2: "",
    description: "",
    isActive: true,
    displayOrder: 0,
  });

  // Fetch existing section on mount
  useEffect(() => {
    if (token) {
      fetchSection();
    }
  }, [token]);

  const fetchSection = async () => {
    try {
      setFetching(true);
      const response = await problemSolutionApi.getAllProblemSolutionSections(token);
      const sections = response.data || [];
      
      if (sections.length > 0) {
        // Use the first section
        const section = sections[0];
        setCurrentSection(section);
        setFormData({
          badgeText: section.badgeText || "",
          title: section.title || "",
          highlightedTitle: section.highlightedTitle || "",
          title2: section.title2 || "",
          description: section.description || "",
          isActive: section.isActive || true,
          displayOrder: section.displayOrder || 0,
        });
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch problem solution section");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "number" ? parseInt(value) : value,
    }));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.highlightedTitle.trim()) {
      toast.error("Highlighted Title is required");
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
        badgeText: formData.badgeText.trim(),
        title: formData.title.trim(),
        highlightedTitle: formData.highlightedTitle.trim(),
        title2: formData.title2.trim(),
        description: formData.description.trim(),
        isActive: formData.isActive,
        displayOrder: formData.displayOrder,
      };

      let response;
      if (currentSection) {
        // Update existing
        response = await problemSolutionApi.updateProblemSolutionSection(currentSection._id, payload, token);
        toast.success("Problem solution section updated successfully");
        // Keep form populated with updated values
        setCurrentSection(response.data);
      } else {
        // Create new
        response = await problemSolutionApi.createProblemSolutionSection(payload, token);
        toast.success("Problem solution section created successfully");
        // Set the newly created section and keep form populated
        setCurrentSection(response.data);
      }
    } catch (error) {
      toast.error(error.message || "Failed to save problem solution section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Problem Solution Section</h1>
        <p className="mt-2 text-slate-600">Manage the problem solution section content</p>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-32 items-center justify-center">
          <p className="text-slate-600">Loading problem solution section...</p>
        </div>
      ) : (
        /* Form Section */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            {currentSection ? "Edit Problem Solution Section" : "Create Problem Solution Section"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Badge Text */}
            <div>
              <label htmlFor="badgeText" className="block text-sm font-medium text-slate-700">
                Badge Text (Optional)
              </label>
              <input
                type="text"
                id="badgeText"
                name="badgeText"
                value={formData.badgeText}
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
                placeholder="Enter title"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* Highlighted Title */}
            <div>
              <label htmlFor="highlightedTitle" className="block text-sm font-medium text-slate-700">
                Highlighted Title (Required)
              </label>
              <input
                type="text"
                id="highlightedTitle"
                name="highlightedTitle"
                value={formData.highlightedTitle}
                onChange={handleInputChange}
                placeholder="Enter highlighted title"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            {/* Title 2 */}
            <div>
              <label htmlFor="title2" className="block text-sm font-medium text-slate-700">
                Title 2 (Optional)
              </label>
              <input
                type="text"
                id="title2"
                name="title2"
                value={formData.title2}
                onChange={handleInputChange}
                placeholder="Enter title 2"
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

            {/* Display Order */}
            <div>
              <label htmlFor="displayOrder" className="block text-sm font-medium text-slate-700">
                Display Order (Optional)
              </label>
              <input
                type="number"
                id="displayOrder"
                name="displayOrder"
                value={formData.displayOrder}
                onChange={handleInputChange}
                placeholder="Enter display order"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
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

export default ProblemSolutionSection;
