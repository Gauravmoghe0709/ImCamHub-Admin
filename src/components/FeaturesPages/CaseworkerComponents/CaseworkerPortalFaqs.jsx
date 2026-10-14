import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as caseworkerPortalFaqApi from "../../../services/FeaturesPage servicee/CaseworkerPortal services/caseworkerPortalFaqApi";
import { toast } from "../../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const CaseworkerPortalFaqs = () => {
  const { token } = useAuth();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
  });

  const [currentFaq, setCurrentFaq] = useState(null);

  // Fetch existing FAQs on mount
  useEffect(() => {
    if (token) {
      fetchFaqs();
    }
  }, [token]);

  const fetchFaqs = async () => {
    try {
      setFetching(true);
      const response = await caseworkerPortalFaqApi.getAllCaseworkerPortalFaqs(token);
      const faqsData = response.data || [];
      setFaqs(faqsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch caseworker portal FAQs");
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
    if (!formData.question.trim()) {
      toast.error("Question is required");
      return false;
    }
    if (!formData.answer.trim()) {
      toast.error("Answer is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentFaq(null);
    setFormData({
      question: "",
      answer: "",
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (faq) => {
    setIsEditing(true);
    setCurrentFaq(faq);
    setFormData({
      question: faq.question || "",
      answer: faq.answer || "",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentFaq(null);
    setFormData({
      question: "",
      answer: "",
    });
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
      };

      let response;
      if (isEditing && currentFaq) {
        // Update existing FAQ
        response = await caseworkerPortalFaqApi.updateCaseworkerPortalFaq(
          currentFaq._id,
          payload,
          token
        );
        toast.success("Caseworker Portal FAQ updated successfully");
      } else {
        // Create new FAQ
        response = await caseworkerPortalFaqApi.createCaseworkerPortalFaq(payload, token);
        toast.success("Caseworker Portal FAQ created successfully");
      }

      // Refresh FAQs list
      await fetchFaqs();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save caseworker portal FAQ");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (faq) => {
    if (!window.confirm("Are you sure you want to delete this Caseworker Portal FAQ?")) {
      return;
    }

    try {
      setLoading(true);
      await caseworkerPortalFaqApi.deleteCaseworkerPortalFaq(faq._id, token);
      toast.success("Caseworker Portal FAQ deleted successfully");
      await fetchFaqs();
    } catch (error) {
      toast.error(error.message || "Failed to delete caseworker portal FAQ");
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
            <h1 className="text-3xl font-bold text-slate-900">FAQs Section</h1>
            <p className="mt-2 text-slate-600">Manage the caseworker portal FAQs</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {faqs.length} {faqs.length === 1 ? "FAQ" : "FAQs"}
            </span>
            <button
              onClick={handleOpenCreateModal}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              + Add FAQ
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading caseworker portal FAQs...</p>
        </div>
      ) : faqs.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No caseworker portal FAQs yet. Create one to get started.</p>
        </div>
      ) : (
        /* FAQs List */
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900">{faq.question}</h3>
                  <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
                  {faq.createdAt && (
                    <p className="mt-3 text-xs text-slate-500">
                      Created: {new Date(faq.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(faq)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(faq)}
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
                  {isEditing ? "Edit FAQ" : "Create FAQ"}
                </h2>
              </div>

              {/* Modal Form */}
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
                    placeholder="Enter question"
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
                    placeholder="Enter answer"
                    rows={6}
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
                    {loading ? "Saving..." : isEditing ? "Update FAQ" : "Create FAQ"}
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

export default CaseworkerPortalFaqs;
