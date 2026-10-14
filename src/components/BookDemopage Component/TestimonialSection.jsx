import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as testimonialApi from "../../services/BookDemopage services/testimonialApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const TestimonialSection = () => {
  const { token } = useAuth();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    quote: "",
    authorName: "",
    authorRole: "",
    authorCompany: "",
  });

  // Fetch record on mount
  useEffect(() => {
    if (token) {
      fetchRecord();
    }
  }, [token]);

  const fetchRecord = async () => {
    try {
      setFetching(true);
      const response = await testimonialApi.getTestimonial(token);
      if (response.data) {
        setRecord(response.data);
        setFormData({
          quote: response.data.quote || "",
          authorName: response.data.authorName || "",
          authorRole: response.data.authorRole || "",
          authorCompany: response.data.authorCompany || "",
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.quote.trim()) {
      toast.error("Quote is required");
      return false;
    }
    if (!formData.authorName.trim()) {
      toast.error("Author name is required");
      return false;
    }
    if (!formData.authorRole.trim()) {
      toast.error("Author role is required");
      return false;
    }
    if (!formData.authorCompany.trim()) {
      toast.error("Author company is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      quote: "",
      authorName: "",
      authorRole: "",
      authorCompany: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!record) return;
    setIsEditing(true);
    setFormData({
      quote: record.quote || "",
      authorName: record.authorName || "",
      authorRole: record.authorRole || "",
      authorCompany: record.authorCompany || "",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormData({
      quote: "",
      authorName: "",
      authorRole: "",
      authorCompany: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prevent duplicate creation if record already exists
    if (!isEditing && record) {
      toast.error("Testimonial already exists");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        quote: formData.quote.trim(),
        authorName: formData.authorName.trim(),
        authorRole: formData.authorRole.trim(),
        authorCompany: formData.authorCompany.trim(),
      };

      let response;
      if (isEditing && record) {
        // Update existing record
        response = await testimonialApi.updateTestimonial(
          record._id,
          payload,
          token
        );
        toast.success("Testimonial updated successfully");
      } else {
        // Create new record
        response = await testimonialApi.createTestimonial(
          payload,
          token
        );
        toast.success("Testimonial created successfully");
      }

      // Update record
      setRecord(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save testimonial");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!record) return;

    if (!window.confirm("Are you sure you want to delete this testimonial?")) {
      return;
    }

    try {
      setLoading(true);
      await testimonialApi.deleteTestimonial(record._id, token);
      toast.success("Testimonial deleted successfully");
      setRecord(null);
      setFormData({
        quote: "",
        authorName: "",
        authorRole: "",
        authorCompany: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete testimonial");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Testimonial</h2>
          <p className="mt-1 text-sm text-slate-600">Manage testimonial content</p>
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
          <p className="text-slate-600">Loading testimonial...</p>
        </div>
      ) : record ? (
        /* Record Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div>
            <div className="mb-4 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ★
                </span>
              ))}
            </div>
            <blockquote className="text-lg font-medium text-slate-900 italic mb-4">
              "{record.quote}"
            </blockquote>
            <div>
              <p className="font-semibold text-slate-900">{record.authorName}</p>
              <p className="text-sm text-slate-600">
                {record.authorRole} at {record.authorCompany}
              </p>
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
      ) : (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No testimonial found.</p>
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
                  {isEditing ? "Edit Testimonial" : "Create Testimonial"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Quote */}
                <div>
                  <label htmlFor="quote" className="block text-sm font-medium text-slate-700">
                    Quote (Required)
                  </label>
                  <textarea
                    id="quote"
                    name="quote"
                    value={formData.quote}
                    onChange={handleInputChange}
                    placeholder="Enter testimonial quote"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Author Name */}
                <div>
                  <label htmlFor="authorName" className="block text-sm font-medium text-slate-700">
                    Author Name (Required)
                  </label>
                  <input
                    type="text"
                    id="authorName"
                    name="authorName"
                    value={formData.authorName}
                    onChange={handleInputChange}
                    placeholder="Enter author name"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Author Role */}
                <div>
                  <label htmlFor="authorRole" className="block text-sm font-medium text-slate-700">
                    Author Role (Required)
                  </label>
                  <input
                    type="text"
                    id="authorRole"
                    name="authorRole"
                    value={formData.authorRole}
                    onChange={handleInputChange}
                    placeholder="e.g., Director, Manager, CEO"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Author Company */}
                <div>
                  <label htmlFor="authorCompany" className="block text-sm font-medium text-slate-700">
                    Author Company (Required)
                  </label>
                  <input
                    type="text"
                    id="authorCompany"
                    name="authorCompany"
                    value={formData.authorCompany}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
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

export default TestimonialSection;
