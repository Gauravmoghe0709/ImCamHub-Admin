import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as faqApi from "../../services/Homepage services/homeFaqApi";
import { toast } from "../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const MAX_FAQS = 6;

const FaqItems = () => {
  const { token } = useAuth();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    displayOrder: 0,
    isActive: true,
  });

  // Fetch all FAQs on mount
  useEffect(() => {
    if (token) {
      fetchFaqs();
    }
  }, [token]);

  const fetchFaqs = async () => {
    try {
      setFetching(true);
      const response = await faqApi.getAllFaqs(token);
      setFaqs(response.data || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch FAQ items");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "displayOrder" ? parseInt(value) || 0 : value,
    }));
  };

  const validateForm = () => {
    if (!formData.question.trim()) {
      toast.error("Question is required");
      return false;
    }
    if (!formData.answer.trim()) {
      toast.error("Answer is required");
      return false;
    }
    if (formData.displayOrder === undefined || formData.displayOrder === null || formData.displayOrder === "") {
      toast.error("Display Order is required");
      return false;
    }
    if (!Number.isInteger(formData.displayOrder)) {
      toast.error("Display Order must be an integer");
      return false;
    }
    return true;
  };

  const handleOpenModal = () => {
    if (faqs.length >= MAX_FAQS) {
      toast.error(`Maximum ${MAX_FAQS} FAQs allowed`);
      return;
    }
    setEditingId(null);
    setFormData({
      question: "",
      answer: "",
      displayOrder: 0,
      isActive: true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        question: formData.question.trim(),
        answer: formData.answer.trim(),
        displayOrder: formData.displayOrder,
        isActive: formData.isActive,
      };

      if (editingId) {
        // Update existing
        const response = await faqApi.updateFaq(editingId, payload, token);
        setFaqs(faqs.map(f => f._id === editingId ? response.data : f));
        toast.success("FAQ item updated successfully");
      } else {
        // Create new
        const response = await faqApi.createFaq(payload, token);
        setFaqs([...faqs, response.data]);
        toast.success("FAQ item created successfully");
      }

      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save FAQ item");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (faq) => {
    setEditingId(faq._id);
    setFormData({
      question: faq.question || "",
      answer: faq.answer || "",
      displayOrder: faq.displayOrder || 0,
      isActive: faq.isActive !== undefined ? faq.isActive : true,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await faqApi.deleteFaq(id, token);
      toast.success("FAQ item deleted successfully");
      setFaqs(faqs.filter(f => f._id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete FAQ item");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const canAddMore = faqs.length < MAX_FAQS;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">FAQ Items</h1>
            <p className="mt-2 text-slate-600">Create and manage FAQ items</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
              {faqs.length} FAQ{faqs.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={handleOpenModal}
              disabled={!canAddMore || loading}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors ${
                canAddMore
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
              title={!canAddMore ? "Maximum 6 FAQs allowed" : ""}
            >
              + Add FAQ
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Cards Grid */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading FAQ items...</p>
        </div>
      ) : faqs.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-slate-600">No FAQ items found. Create one to get started.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* FAQ Header with Status Badge */}
              <div className="mb-4 flex items-start justify-between">
                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">{faq.question}</h3>
                <span
                  className={`ml-2 shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
                    faq.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {faq.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              {/* FAQ Content */}
              <div className="flex-1 space-y-3 mb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Answer</p>
                  <p className="text-sm text-slate-700 line-clamp-3">{faq.answer}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Display Order</p>
                  <p className="text-sm text-slate-900 font-medium">{faq.displayOrder}</p>
                </div>
              </div>

              {/* FAQ Actions */}
              <div className="flex gap-2 border-t border-slate-200 pt-4">
                <button
                  onClick={() => handleEdit(faq)}
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Edit2 size={16} />
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(faq._id)}
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>

              {/* Delete Confirmation Modal */}
              {showDeleteConfirm === faq._id && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                  <div className="rounded-lg bg-white p-6 shadow-lg max-w-sm w-full">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Delete FAQ Item?
                    </h3>
                    <p className="text-slate-600 mb-6">
                      Are you sure you want to delete this FAQ item? This action cannot be undone.
                    </p>
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => setShowDeleteConfirm(null)}
                        disabled={loading}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleDelete(faq._id)}
                        disabled={loading}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors disabled:opacity-50"
                      >
                        {loading ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit FAQ Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-lg bg-white p-6 shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              {editingId ? "Edit FAQ Item" : "Add FAQ Item"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Question */}
              <div>
                <label htmlFor="question" className="block text-sm font-medium text-slate-700">
                  Question (Required)
                </label>
                <input
                  type="text"
                  id="question"
                  name="question"
                  value={formData.question}
                  onChange={handleInputChange}
                  placeholder="Enter FAQ question"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* Answer */}
              <div>
                <label htmlFor="answer" className="block text-sm font-medium text-slate-700">
                  Answer (Required)
                </label>
                <textarea
                  id="answer"
                  name="answer"
                  value={formData.answer}
                  onChange={handleInputChange}
                  placeholder="Enter FAQ answer"
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* Display Order */}
              <div>
                <label htmlFor="displayOrder" className="block text-sm font-medium text-slate-700">
                  Display Order (Required)
                </label>
                <input
                  type="number"
                  id="displayOrder"
                  name="displayOrder"
                  value={formData.displayOrder}
                  onChange={handleInputChange}
                  placeholder="Enter display order"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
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
              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Saving..." : editingId ? "Update FAQ" : "Add FAQ"}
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

export default FaqItems;
