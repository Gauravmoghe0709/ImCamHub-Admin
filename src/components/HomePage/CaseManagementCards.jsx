import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as caseManagementApi from "../../services/Homepage services/homeCaseManagementApi";
import { toast } from "../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const MAX_CARDS = 6;

const CaseManagementCards = () => {
  const { token } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: [],
    displayOrder: 0,
    isActive: true,
  });
  const [tagsInput, setTagsInput] = useState("");

  // Fetch all cards on mount
  useEffect(() => {
    if (token) {
      fetchCards();
    }
  }, [token]);

  const fetchCards = async () => {
    try {
      setFetching(true);
      const response = await caseManagementApi.getAllCaseManagementCards(token);
      setCards(response.data || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch case management cards");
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

  const handleAddTag = (e) => {
    e.preventDefault();
    if (tagsInput.trim() && !formData.tags.includes(tagsInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagsInput.trim()],
      }));
      setTagsInput("");
    }
  };

  const handleRemoveTag = (tag) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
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
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      tags: [],
      displayOrder: 0,
      isActive: true,
    });
    setTagsInput("");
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
        title: formData.title.trim(),
        description: formData.description.trim(),
        tags: formData.tags,
        displayOrder: formData.displayOrder,
        isActive: formData.isActive,
      };

      if (editingId) {
        // Update existing
        const response = await caseManagementApi.updateCaseManagementCard(editingId, payload, token);
        setCards(cards.map(c => c._id === editingId ? response.data : c));
        toast.success("Case management card updated successfully");
      } else {
        // Create new
        const response = await caseManagementApi.createCaseManagementCard(payload, token);
        setCards([...cards, response.data]);
        toast.success("Case management card created successfully");
      }

      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save case management card");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (card) => {
    setEditingId(card._id);
    setFormData({
      title: card.title || "",
      description: card.description || "",
      tags: card.tags || [],
      displayOrder: card.displayOrder || 0,
      isActive: card.isActive !== undefined ? card.isActive : true,
    });
    setTagsInput("");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await caseManagementApi.deleteCaseManagementCard(id, token);
      toast.success("Case management card deleted successfully");
      setCards(cards.filter(c => c._id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete case management card");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const canAddMore = cards.length < MAX_CARDS;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Case Management Cards</h1>
            <p className="mt-2 text-slate-600">Create and manage case management cards</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
              {cards.length} Card{cards.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={handleOpenModal}
              disabled={!canAddMore || loading}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors ${
                canAddMore
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
              title={!canAddMore ? "Maximum 6 cards allowed" : ""}
            >
              + Add Card
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading case management cards...</p>
        </div>
      ) : cards.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
          <p className="text-slate-600">No case management cards found. Create one to get started.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card._id}
              className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Card Header with Status Badge */}
              <div className="mb-4 flex items-start justify-between">
                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">{card.title}</h3>
                <span
                  className={`ml-2 shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
                    card.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {card.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex-1 space-y-3 mb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Description</p>
                  <p className="text-sm text-slate-700 line-clamp-3">{card.description}</p>
                </div>

                {card.tags && card.tags.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Tags</p>
                    <div className="flex flex-wrap gap-1">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Display Order</p>
                  <p className="text-sm text-slate-900 font-medium">{card.displayOrder}</p>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex gap-2 border-t border-slate-200 pt-4">
                <button
                  onClick={() => handleEdit(card)}
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Edit2 size={16} />
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(card._id)}
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>

              {/* Delete Confirmation Modal */}
              {showDeleteConfirm === card._id && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                  <div className="rounded-lg bg-white p-6 shadow-lg max-w-sm w-full">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Delete Case Management Card?
                    </h3>
                    <p className="text-slate-600 mb-6">
                      Are you sure you want to delete this case management card? This action cannot be undone.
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
                        onClick={() => handleDelete(card._id)}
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

      {/* Add/Edit Card Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-lg bg-white p-6 shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              {editingId ? "Edit Case Management Card" : "Add Case Management Card"}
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
                  placeholder="Enter card title"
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
                  placeholder="Enter card description"
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tags (Optional)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Enter tag and press Add"
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-300 transition-colors"
                  >
                    Add
                  </button>
                </div>
                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag) => (
                      <div
                        key={tag}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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
                  {loading ? "Saving..." : editingId ? "Update Card" : "Add Card"}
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

export default CaseManagementCards;
