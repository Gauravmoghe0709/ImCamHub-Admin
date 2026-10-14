import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as ourSolutionsCardsApi from "../../services/Solutionspage services/ourSolutionsCardsApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const MAX_CARDS = 8;

const OurSolutionsCards = () => {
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
    display_order: 1,
    is_active: true,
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
      const response = await ourSolutionsCardsApi.getAllOurSolutionsCards(token);
      const cardsData = response.data || [];
      setCards(cardsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch our solutions cards");
      console.error("Fetch error:", error);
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
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (formData.display_order === "" || formData.display_order === null) {
      toast.error("Display Order is required");
      return false;
    }
    if (!Number.isInteger(Number(formData.display_order))) {
      toast.error("Display Order must be an integer");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    // Safety check: prevent opening if already at max
    if (cards.length >= MAX_CARDS) {
      toast.error(`Maximum ${MAX_CARDS} cards allowed`);
      return;
    }

    setIsEditing(false);
    setCurrentCard(null);
    setFormData({
      title: "",
      description: "",
      display_order: cards.length + 1,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (card) => {
    setIsEditing(true);
    setCurrentCard(card);
    setFormData({
      title: card.title || "",
      description: card.description || "",
      display_order: card.display_order || 1,
      is_active: card.is_active !== undefined ? card.is_active : true,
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
      display_order: 1,
      is_active: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Double-check: prevent creating 9th card
      if (!isEditing && cards.length >= MAX_CARDS) {
        toast.error(`Maximum ${MAX_CARDS} cards allowed`);
        setLoading(false);
        return;
      }

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        display_order: Number(formData.display_order),
        is_active: formData.is_active,
      };

      if (isEditing && currentCard) {
        // Update existing card
        await ourSolutionsCardsApi.updateOurSolutionsCard(
          currentCard._id,
          payload,
          token
        );
        toast.success("Our Solutions Card updated successfully");
      } else {
        // Create new card
        await ourSolutionsCardsApi.createOurSolutionsCard(payload, token);
        toast.success("Our Solutions Card created successfully");
      }

      // Refresh cards list
      await fetchCards();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save our solutions card");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (card) => {
    if (!window.confirm("Are you sure you want to delete this Our Solutions Card?")) {
      return;
    }

    try {
      setLoading(true);
      await ourSolutionsCardsApi.deleteOurSolutionsCard(card._id, token);
      toast.success("Our Solutions Card deleted successfully");
      await fetchCards();
    } catch (error) {
      toast.error(error.message || "Failed to delete our solutions card");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (card) => {
    try {
      setLoading(true);
      const newStatus = !card.is_active;
      await ourSolutionsCardsApi.toggleOurSolutionsCardStatus(
        card._id,
        newStatus,
        token
      );
      toast.success(
        `Our Solutions Card ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchCards();
    } catch (error) {
      toast.error(error.message || "Failed to toggle our solutions card status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const isMaxCards = cards.length >= MAX_CARDS;
  const cardCountLabel = cards.length === 1 ? "1 Card" : `${cards.length} Cards`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Our Solutions Cards
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {cardCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage our solutions page cards</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            disabled={isMaxCards}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              isMaxCards
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            + Add Card
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading our solutions cards...</p>
        </div>
      ) : cards.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No our solutions cards yet. Create one to get started.</p>
        </div>
      ) : (
        /* Cards List */
        <div className="space-y-4">
          {cards.map((card) => (
            <div
              key={card._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-slate-900 break-words">
                      {card.title}
                    </h3>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium flex-shrink-0 ${
                        card.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {card.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 break-words">
                    {card.description}
                  </p>
                  <div className="mt-3 text-xs text-slate-500">
                    Display Order: {card.display_order}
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
                    onClick={() => handleToggleStatus(card)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      card.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {card.is_active ? "Deactivate" : "Activate"}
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
                  {isEditing ? "Edit Our Solutions Card" : "Create Our Solutions Card"}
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
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Display Order */}
                <div>
                  <label htmlFor="display_order" className="block text-sm font-medium text-slate-700">
                    Display Order (Required)
                  </label>
                  <input
                    type="number"
                    id="display_order"
                    name="display_order"
                    value={formData.display_order}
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
                    id="is_active"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="is_active" className="text-sm font-medium text-slate-700">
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

export default OurSolutionsCards;
