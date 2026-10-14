import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import * as caseworkerPortalCardsApi from "../../../services/FeaturesPage servicee/CaseworkerPortal services/caseworkerPortalCardsApi";
import { toast } from "../../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const MAX_CARDS = 6;

const CaseworkerPortalCards = () => {
  const { token } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    displayOrder: 1,
    isActive: true,
  });

  const [currentCard, setCurrentCard] = useState(null);

  // Fetch existing cards on mount
  useEffect(() => {
    if (token) {
      fetchCards();
    }
  }, [token]);

  const fetchCards = async () => {
    try {
      setFetching(true);
      const response = await caseworkerPortalCardsApi.getAllCaseworkerPortalCards(token);
      const cardsData = response.data || [];
      // Sort by displayOrder for consistent display
      const sorted = cardsData.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setCards(sorted);
    } catch (error) {
      toast.error(error.message || "Failed to fetch caseworker portal cards");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "displayOrder" ? parseInt(value) || 1 : value,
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
    if (!formData.displayOrder || formData.displayOrder < 1) {
      toast.error("Display Order must be a positive number");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    // Frontend enforcement: prevent creating new card when max is reached
    if (cards.length >= MAX_CARDS) {
      toast.error(`Maximum ${MAX_CARDS} cards allowed`);
      return;
    }

    setIsEditing(false);
    setCurrentCard(null);
    setFormData({
      title: "",
      description: "",
      displayOrder: cards.length + 1,
      isActive: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (card) => {
    setIsEditing(true);
    setCurrentCard(card);
    setFormData({
      title: card.title || "",
      description: card.description || "",
      displayOrder: card.displayOrder || 1,
      isActive: card.isActive !== undefined ? card.isActive : true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentCard(null);
    setFormData({
      title: "",
      description: "",
      displayOrder: 1,
      isActive: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Frontend enforcement: re-check before POST (in case cards were added by other user)
      if (!isEditing && cards.length >= MAX_CARDS) {
        toast.error(`Maximum ${MAX_CARDS} cards allowed`);
        return;
      }

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        displayOrder: formData.displayOrder,
        isActive: formData.isActive,
      };

      let response;
      if (isEditing && currentCard) {
        // Update existing card
        response = await caseworkerPortalCardsApi.updateCaseworkerPortalCard(currentCard._id, payload, token);
        toast.success("Caseworker Portal Card updated successfully");
      } else {
        // Create new card
        response = await caseworkerPortalCardsApi.createCaseworkerPortalCard(payload, token);
        toast.success("Caseworker Portal Card created successfully");
      }

      // Refresh cards list
      await fetchCards();
      handleCloseModal();
    } catch (error) {
      // Handle 400 Conflict (max cards reached)
      if (error.message?.includes("400") || error.message?.includes("Maximum")) {
        toast.error(`Maximum ${MAX_CARDS} cards allowed`);
        await fetchCards();
      } else {
        toast.error(error.message || "Failed to save caseworker portal card");
      }
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (card) => {
    if (!window.confirm("Are you sure you want to delete this Caseworker Portal Card?")) {
      return;
    }

    try {
      setLoading(true);
      await caseworkerPortalCardsApi.deleteCaseworkerPortalCard(card._id, token);
      toast.success("Caseworker Portal Card deleted successfully");
      await fetchCards();
    } catch (error) {
      toast.error(error.message || "Failed to delete caseworker portal card");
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
            <h1 className="text-3xl font-bold text-slate-900">Cards Section</h1>
            <p className="mt-2 text-slate-600">Manage the caseworker portal cards (max {MAX_CARDS})</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {cards.length}/{MAX_CARDS} Cards
            </span>
            <button
              onClick={handleOpenCreateModal}
              disabled={cards.length >= MAX_CARDS || loading}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={cards.length >= MAX_CARDS ? `Maximum ${MAX_CARDS} cards reached` : "Add Card"}
            >
              + Add Card
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading caseworker portal cards...</p>
        </div>
      ) : cards.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No caseworker portal cards yet. Create one to get started.</p>
        </div>
      ) : (
        /* Cards List */
        <div className="space-y-4">
          {cards.map((card) => (
            <div
              key={card._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 flex-shrink-0">
                      Order: {card.displayOrder}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{card.description}</p>
                  <div className="mt-3 flex items-center gap-4">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        card.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {card.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(card)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(card)}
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
                  {isEditing ? "Edit Card" : "Create Card"}
                </h2>
              </div>

              {/* Modal Form */}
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
                    min="1"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                  <p className="mt-1 text-xs text-slate-500">Cards will be sorted by this order value</p>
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
                    {loading ? "Saving..." : isEditing ? "Update Card" : "Create Card"}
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

export default CaseworkerPortalCards;
