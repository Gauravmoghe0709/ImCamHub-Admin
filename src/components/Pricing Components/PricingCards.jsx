import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as pricingCardApi from "../../services/Pricing services/pricingCardApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, X, Plus, ChevronDown, ChevronUp } from "lucide-react";

const MIN_FEATURES = 1;
const MAX_FEATURES = 10;

const PricingCards = () => {
  const { token } = useAuth();
  const [pricingCards, setPricingCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  // Form state for pricing card
  const [formData, setFormData] = useState({
    planName: "",
    price: "",
    billingPeriod: "",
    description: "",
    highlightedText: "",
    isPopular: false,
    popularText: "",
    buttonText: "",
    buttonLink: "",
    categories: [
      {
        categoryName: "",
        features: [""],
      },
    ],
  });

  const [currentCard, setCurrentCard] = useState(null);

  // Fetch pricing cards on mount
  useEffect(() => {
    if (token) {
      fetchPricingCards();
    }
  }, [token]);

  const fetchPricingCards = async () => {
    try {
      setFetching(true);
      const response = await pricingCardApi.getPricingCards(token);
      const cardsData = response.data || [];
      setPricingCards(cardsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch pricing cards");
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

  const handleCategoryNameChange = (catIndex, value) => {
    const newCategories = [...formData.categories];
    newCategories[catIndex].categoryName = value;
    setFormData((prev) => ({
      ...prev,
      categories: newCategories,
    }));
  };

  const handleFeatureChange = (catIndex, featureIndex, value) => {
    const newCategories = [...formData.categories];
    newCategories[catIndex].features[featureIndex] = value;
    setFormData((prev) => ({
      ...prev,
      categories: newCategories,
    }));
  };

  const handleAddFeatureToCategory = (catIndex) => {
    const newCategories = [...formData.categories];
    if (newCategories[catIndex].features.length < MAX_FEATURES) {
      newCategories[catIndex].features.push("");
      setFormData((prev) => ({
        ...prev,
        categories: newCategories,
      }));
    } else {
      toast.error(`Maximum ${MAX_FEATURES} features per category allowed`);
    }
  };

  const handleRemoveFeatureFromCategory = (catIndex, featureIndex) => {
    const newCategories = [...formData.categories];
    if (newCategories[catIndex].features.length > MIN_FEATURES) {
      newCategories[catIndex].features.splice(featureIndex, 1);
      setFormData((prev) => ({
        ...prev,
        categories: newCategories,
      }));
    } else {
      toast.error(`Minimum ${MIN_FEATURES} feature per category required`);
    }
  };

  const handleAddCategory = () => {
    setFormData((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        {
          categoryName: "",
          features: [""],
        },
      ],
    }));
  };

  const handleRemoveCategory = (catIndex) => {
    if (formData.categories.length > 1) {
      setFormData((prev) => ({
        ...prev,
        categories: prev.categories.filter((_, i) => i !== catIndex),
      }));
    } else {
      toast.error("At least one category is required");
    }
  };

  const validateForm = () => {
    if (!formData.planName.trim()) {
      toast.error("Plan name is required");
      return false;
    }
    if (!formData.price.trim()) {
      toast.error("Price is required");
      return false;
    }
    if (!formData.billingPeriod.trim()) {
      toast.error("Billing period is required");
      return false;
    }
    if (formData.categories.length === 0) {
      toast.error("At least one category is required");
      return false;
    }

    for (const category of formData.categories) {
      if (!category.categoryName.trim()) {
        toast.error("All category names are required");
        return false;
      }

      const validFeatures = category.features.filter((f) => f.trim());
      if (validFeatures.length === 0) {
        toast.error(`Category "${category.categoryName}" must have at least one feature`);
        return false;
      }
      if (validFeatures.length < MIN_FEATURES) {
        toast.error(`Each category must have at least ${MIN_FEATURES} feature`);
        return false;
      }
      if (validFeatures.length > MAX_FEATURES) {
        toast.error(`Each category cannot have more than ${MAX_FEATURES} features`);
        return false;
      }
    }

    if (!formData.buttonText.trim()) {
      toast.error("Button text is required");
      return false;
    }
    if (!formData.buttonLink.trim()) {
      toast.error("Button link is required");
      return false;
    }

    if (formData.isPopular && !formData.popularText.trim()) {
      toast.error("Popular text is required when marking as popular");
      return false;
    }

    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentCard(null);
    setFormData({
      planName: "",
      price: "",
      billingPeriod: "",
      description: "",
      highlightedText: "",
      isPopular: false,
      popularText: "",
      buttonText: "",
      buttonLink: "",
      categories: [
        {
          categoryName: "",
          features: [""],
        },
      ],
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (card) => {
    setIsEditing(true);
    setCurrentCard(card);
    setFormData({
      planName: card.planName || "",
      price: card.price || "",
      billingPeriod: card.billingPeriod || "",
      description: card.description || "",
      highlightedText: card.highlightedText || "",
      isPopular: card.isPopular || false,
      popularText: card.popularText || "",
      buttonText: card.buttonText || "",
      buttonLink: card.buttonLink || "",
      categories:
        card.categories && card.categories.length > 0
          ? card.categories.map((cat) => ({
              categoryName: cat.categoryName || "",
              features: cat.features && cat.features.length > 0 ? [...cat.features] : [""],
            }))
          : [
              {
                categoryName: "",
                features: [""],
              },
            ],
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentCard(null);
    setFormData({
      planName: "",
      price: "",
      billingPeriod: "",
      description: "",
      highlightedText: "",
      isPopular: false,
      popularText: "",
      buttonText: "",
      buttonLink: "",
      categories: [
        {
          categoryName: "",
          features: [""],
        },
      ],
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
        planName: formData.planName.trim(),
        price: formData.price.trim(),
        billingPeriod: formData.billingPeriod.trim(),
        description: formData.description.trim(),
        highlightedText: formData.highlightedText.trim(),
        isPopular: formData.isPopular,
        popularText: formData.isPopular ? formData.popularText.trim() : "",
        buttonText: formData.buttonText.trim(),
        buttonLink: formData.buttonLink.trim(),
        categories: formData.categories.map((cat) => ({
          categoryName: cat.categoryName.trim(),
          features: cat.features.filter((f) => f.trim()).map((f) => f.trim()),
        })),
      };

      if (isEditing && currentCard) {
        // Update existing card
        await pricingCardApi.updatePricingCard(currentCard._id, payload, token);
        toast.success("Pricing card updated successfully");
      } else {
        // Create new card
        await pricingCardApi.createPricingCard(payload, token);
        toast.success("Pricing card created successfully");
      }

      // Refresh cards list
      await fetchPricingCards();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save pricing card");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (card) => {
    if (!window.confirm("Are you sure you want to delete this pricing card?")) {
      return;
    }

    try {
      setLoading(true);
      await pricingCardApi.deletePricingCard(card._id, token);
      toast.success("Pricing card deleted successfully");
      await fetchPricingCards();
    } catch (error) {
      toast.error(error.message || "Failed to delete pricing card");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCardExpanded = (cardId) => {
    setExpandedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const toggleCategoryExpanded = (key) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const cardCountLabel = pricingCards.length === 1 ? "1 Card" : `${pricingCards.length} Cards`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Pricing Cards
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {cardCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage pricing cards with unlimited categories and features (max 5 per category)</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Card
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading pricing cards...</p>
        </div>
      ) : pricingCards.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No pricing cards yet. Create one to get started.</p>
        </div>
      ) : (
        /* Cards List */
        <div className="space-y-4">
          {pricingCards.map((card) => {
            const isExpanded = expandedCards.has(card._id);
            return (
              <div
                key={card._id}
                className="rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 break-words">
                        {card.planName}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        <span className="font-semibold text-slate-900">{card.price}</span> {card.billingPeriod}
                      </p>
                      {card.highlightedText && (
                        <p className="text-sm font-medium text-blue-600 mt-2 break-words">
                          {card.highlightedText}
                        </p>
                      )}
                      {card.description && (
                        <p className="text-sm text-slate-600 line-clamp-2 mt-2 break-words">
                          {card.description}
                        </p>
                      )}
                      <div className="mt-3 flex items-center gap-2 flex-wrap text-xs">
                        {card.isPopular && (
                          <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">
                            {card.popularText}
                          </span>
                        )}
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                          {card.categories?.length || 0} {card.categories?.length === 1 ? "Category" : "Categories"}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0 ml-2">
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
                      <button
                        onClick={() => toggleCardExpanded(card._id)}
                        className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors"
                        title={isExpanded ? "Collapse" : "Expand"}
                      >
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Categories Section */}
                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50">
                    <div className="p-6 space-y-4">
                      {card.categories && card.categories.length > 0 ? (
                        card.categories.map((category, catIdx) => {
                          const catKey = `${card._id}-${catIdx}`;
                          const isCategoryExpanded = expandedCategories.has(catKey);
                          return (
                            <div
                              key={catIdx}
                              className="bg-white rounded-lg border border-slate-200 overflow-hidden"
                            >
                              {/* Category Header */}
                              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50" onClick={() => toggleCategoryExpanded(catKey)}>
                                <h4 className="font-semibold text-slate-900">
                                  {category.categoryName}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
                                    {category.features?.length || 0} features
                                  </span>
                                  {isCategoryExpanded ? (
                                    <ChevronUp size={18} className="text-slate-600" />
                                  ) : (
                                    <ChevronDown size={18} className="text-slate-600" />
                                  )}
                                </div>
                              </div>

                              {/* Category Features */}
                              {isCategoryExpanded && (
                                <div className="border-t border-slate-200 p-4 space-y-2">
                                  {category.features && category.features.length > 0 ? (
                                    <ul className="space-y-2">
                                      {category.features.map((feature, idx) => (
                                        <li
                                          key={idx}
                                          className="text-sm text-slate-600 flex items-start gap-2"
                                        >
                                          <span className="text-blue-600 font-bold mt-0.5">•</span>
                                          <span className="break-words">{feature}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-sm text-slate-500 italic">No features</p>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-sm text-slate-500 italic">No categories</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditing ? "Edit Pricing Card" : "Create Pricing Card"}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Card Info */}
                <div className="space-y-6 border-b border-slate-200 pb-6">
                  {/* Plan Name */}
                  <div>
                    <label htmlFor="planName" className="block text-sm font-medium text-slate-700">
                      Plan Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="planName"
                      name="planName"
                      value={formData.planName}
                      onChange={handleInputChange}
                      placeholder="e.g., Professional"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label htmlFor="price" className="block text-sm font-medium text-slate-700">
                      Price <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="e.g., £49/month"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  {/* Billing Period */}
                  <div>
                    <label htmlFor="billingPeriod" className="block text-sm font-medium text-slate-700">
                      Billing Period <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="billingPeriod"
                      name="billingPeriod"
                      value={formData.billingPeriod}
                      onChange={handleInputChange}
                      placeholder="e.g., month"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Enter description"
                      rows={3}
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    />
                  </div>

                  {/* Highlighted Text */}
                  <div>
                    <label htmlFor="highlightedText" className="block text-sm font-medium text-slate-700">
                      Highlighted Text
                    </label>
                    <input
                      type="text"
                      id="highlightedText"
                      name="highlightedText"
                      value={formData.highlightedText}
                      onChange={handleInputChange}
                      placeholder="e.g., Most Popular"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  {/* Is Popular */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="isPopular"
                      name="isPopular"
                      checked={formData.isPopular}
                      onChange={handleInputChange}
                      className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <label htmlFor="isPopular" className="text-sm font-medium text-slate-700">
                      Mark as Popular
                    </label>
                  </div>

                  {/* Popular Text (conditional) */}
                  {formData.isPopular && (
                    <div>
                      <label htmlFor="popularText" className="block text-sm font-medium text-slate-700">
                        Popular Text <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="popularText"
                        name="popularText"
                        value={formData.popularText}
                        onChange={handleInputChange}
                        placeholder="e.g., Most Popular"
                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  )}

                  {/* Button Text */}
                  <div>
                    <label htmlFor="buttonText" className="block text-sm font-medium text-slate-700">
                      Button Text <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="buttonText"
                      name="buttonText"
                      value={formData.buttonText}
                      onChange={handleInputChange}
                      placeholder="e.g., Get Started"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  {/* Button Link */}
                  <div>
                    <label htmlFor="buttonLink" className="block text-sm font-medium text-slate-700">
                      Button Link <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="buttonLink"
                      name="buttonLink"
                      value={formData.buttonLink}
                      onChange={handleInputChange}
                      placeholder="e.g., /contact"
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>
                </div>

                {/* Categories Section */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Categories <span className="text-red-500">*</span>
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddCategory}
                      className="flex items-center gap-1 bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Plus size={16} /> Add Category
                    </button>
                  </div>

                  <div className="space-y-4">
                    {formData.categories.map((category, catIndex) => (
                      <div
                        key={catIndex}
                        className="border border-slate-300 rounded-lg p-4 bg-white space-y-4"
                      >
                        {/* Category Header */}
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={category.categoryName}
                            onChange={(e) => handleCategoryNameChange(catIndex, e.target.value)}
                            placeholder="Category name (e.g., Basic Features)"
                            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveCategory(catIndex)}
                            disabled={formData.categories.length === 1}
                            className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Remove category"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>

                        {/* Features */}
                        <div className="space-y-3 pl-4 border-l-2 border-slate-300">
                          <div className="flex items-center justify-between">
                            <label className="block text-sm font-medium text-slate-700">
                              Features ({category.features.filter((f) => f.trim()).length}/{MAX_FEATURES})
                            </label>
                            <button
                              type="button"
                              onClick={() => handleAddFeatureToCategory(catIndex)}
                              disabled={category.features.length >= MAX_FEATURES}
                              className={`text-sm px-2 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                                category.features.length >= MAX_FEATURES
                                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                  : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                              }`}
                            >
                              <Plus size={14} /> Add Feature
                            </button>
                          </div>

                          <div className="space-y-2">
                            {category.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex gap-2">
                                <input
                                  type="text"
                                  value={feature}
                                  onChange={(e) =>
                                    handleFeatureChange(catIndex, featureIndex, e.target.value)
                                  }
                                  placeholder={`Feature ${featureIndex + 1}`}
                                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveFeatureFromCategory(catIndex, featureIndex)
                                  }
                                  disabled={category.features.length === 1}
                                  className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                  title="Remove feature"
                                >
                                  <X size={18} />
                                </button>
                              </div>
                            ))}
                          </div>

                          <p className="text-xs text-slate-500">
                            Min {MIN_FEATURES}, Max {MAX_FEATURES} features per category. Empty features will be ignored.
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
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

export default PricingCards;
