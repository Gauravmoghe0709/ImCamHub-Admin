import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as pricingPageFeaturesApi from "../../services/Pricing services/PricingPageFeatures.Service";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, Plus, ChevronUp, ChevronDown, X } from "lucide-react";

const PricingPageFeatures = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [featuresRecord, setFeaturesRecord] = useState(null);
  const [isCreatingSection, setIsCreatingSection] = useState(true);
  const [showFeatureModal, setShowFeatureModal] = useState(false);
  const [isEditingFeature, setIsEditingFeature] = useState(false);
  const [currentFeatureId, setCurrentFeatureId] = useState(null);

  // Table Settings Form
  const [tableSettingsData, setTableSettingsData] = useState({
    featureColumnTitle: "",
    standardPlanTitle: "",
    proPlanTitle: "",
    isActive: true,
  });

  // Feature Form
  const [featureFormData, setFeatureFormData] = useState({
    featureName: "",
    standardValue: "",
    standardIncluded: false,
    proValue: "",
    proIncluded: false,
    displayOrder: 0,
  });

  // Fetch existing features on mount
  useEffect(() => {
    if (token) {
      fetchFeatures();
    }
  }, [token]);

  const fetchFeatures = async () => {
    try {
      setFetching(true);
      const response = await pricingPageFeaturesApi.getPricingPageFeatures(token);

      if (response.success && response.data) {
        setFeaturesRecord(response.data);
        setTableSettingsData({
          featureColumnTitle: response.data.featureColumnTitle || "",
          standardPlanTitle: response.data.standardPlanTitle || "",
          proPlanTitle: response.data.proPlanTitle || "",
          isActive: response.data.isActive !== undefined ? response.data.isActive : true,
        });
        setIsCreatingSection(false);
      } else {
        // No record exists
        setFeaturesRecord(null);
        setTableSettingsData({
          featureColumnTitle: "",
          standardPlanTitle: "",
          proPlanTitle: "",
          isActive: true,
        });
        setIsCreatingSection(true);
      }
    } catch (error) {
      // 404 is expected when no record exists
      setFeaturesRecord(null);
      setTableSettingsData({
        featureColumnTitle: "",
        standardPlanTitle: "",
        proPlanTitle: "",
        isActive: true,
      });
      setIsCreatingSection(true);
    } finally {
      setFetching(false);
    }
  };

  const handleTableSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTableSettingsData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFeatureFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFeatureFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "displayOrder" ? parseInt(value) || 0 : value,
    }));
  };

  const validateTableSettings = () => {
    if (!tableSettingsData.featureColumnTitle.trim()) {
      toast.error("Feature Column Title is required");
      return false;
    }
    if (!tableSettingsData.standardPlanTitle.trim()) {
      toast.error("Standard Plan Title is required");
      return false;
    }
    if (!tableSettingsData.proPlanTitle.trim()) {
      toast.error("Pro Plan Title is required");
      return false;
    }
    return true;
  };

  const validateFeatureForm = () => {
    if (!featureFormData.featureName.trim()) {
      toast.error("Feature Name is required");
      return false;
    }
    return true;
  };

  const handleSaveTableSettings = async (e) => {
    e.preventDefault();

    if (!validateTableSettings()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        featureColumnTitle: tableSettingsData.featureColumnTitle.trim(),
        standardPlanTitle: tableSettingsData.standardPlanTitle.trim(),
        proPlanTitle: tableSettingsData.proPlanTitle.trim(),
        isActive: tableSettingsData.isActive,
      };

      if (isCreatingSection) {
        // Create new features section
        const response = await pricingPageFeaturesApi.createPricingPageFeatures(payload, token);
        if (response.data) {
          setFeaturesRecord(response.data);
          setIsCreatingSection(false);
          toast.success("Features Section created successfully");
        }
      } else {
        // Update existing section
        const response = await pricingPageFeaturesApi.updatePricingPageFeatures(payload, token);
        if (response.data) {
          setFeaturesRecord(response.data);
          toast.success("Features Section updated successfully");
        }
      }
    } catch (error) {
      if (error.message.includes("already exists")) {
        toast.error("Features Section already exists. Please refresh and update instead.");
        await fetchFeatures();
      } else {
        toast.error(error.message || "Failed to save features section");
      }
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const openFeatureModal = (feature = null) => {
    if (feature) {
      // Edit mode
      setIsEditingFeature(true);
      setCurrentFeatureId(feature._id);
      setFeatureFormData({
        featureName: feature.featureName || "",
        standardValue: feature.standardValue || "",
        standardIncluded: feature.standardIncluded || false,
        proValue: feature.proValue || "",
        proIncluded: feature.proIncluded || false,
        displayOrder: feature.displayOrder || 0,
      });
    } else {
      // Create mode
      setIsEditingFeature(false);
      setCurrentFeatureId(null);
      setFeatureFormData({
        featureName: "",
        standardValue: "",
        standardIncluded: false,
        proValue: "",
        proIncluded: false,
        displayOrder: 0,
      });
    }
    setShowFeatureModal(true);
  };

  const closeFeatureModal = () => {
    setShowFeatureModal(false);
    setIsEditingFeature(false);
    setCurrentFeatureId(null);
    setFeatureFormData({
      featureName: "",
      standardValue: "",
      standardIncluded: false,
      proValue: "",
      proIncluded: false,
      displayOrder: 0,
    });
  };

  const handleSaveFeature = async (e) => {
    e.preventDefault();

    if (!validateFeatureForm()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        featureName: featureFormData.featureName.trim(),
        standardValue: featureFormData.standardValue.trim(),
        standardIncluded: featureFormData.standardIncluded,
        proValue: featureFormData.proValue.trim(),
        proIncluded: featureFormData.proIncluded,
        displayOrder: featureFormData.displayOrder,
      };

      if (isEditingFeature) {
        // Update feature - API returns entire parent document
        const response = await pricingPageFeaturesApi.updateFeature(currentFeatureId, payload, token);
        if (response.data) {
          // response.data is the entire parent document, so extract features array
          setFeaturesRecord(response.data);
          toast.success("Feature updated successfully");
        }
      } else {
        // Add new feature - API returns entire parent document
        const response = await pricingPageFeaturesApi.addFeature(payload, token);
        if (response.data) {
          // response.data is the entire parent document with all features
          // Simply update the entire features record with the response
          setFeaturesRecord(response.data);
          toast.success("Feature added successfully");
        }
      }

      closeFeatureModal();
    } catch (error) {
      toast.error(error.message || "Failed to save feature");
      console.error("Feature save error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFeature = async (featureId) => {
    if (!window.confirm("Are you sure you want to delete this feature?")) {
      return;
    }

    try {
      setLoading(true);
      const response = await pricingPageFeaturesApi.deleteFeature(featureId, token);
      
      // API returns entire parent document with updated features array
      if (response.data) {
        setFeaturesRecord(response.data);
        toast.success("Feature deleted successfully");
      }
    } catch (error) {
      toast.error(error.message || "Failed to delete feature");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReorderFeature = async (featureId, newOrder) => {
    try {
      setLoading(true);
      const response = await pricingPageFeaturesApi.reorderFeature(featureId, { displayOrder: newOrder }, token);
      
      // API returns entire parent document with updated features array
      if (response.data) {
        setFeaturesRecord(response.data);
        toast.success("Feature reordered successfully");
      }
    } catch (error) {
      toast.error(error.message || "Failed to reorder feature");
      console.error("Reorder error:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderFeatureValue = (value, included) => {
    if (value && value.trim()) {
      return value;
    }
    if (included) {
      return "✓";
    }
    return "—";
  };

  if (fetching) {
    return (
      <div className="space-y-8 p-6">
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading Pricing Page Features...</p>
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
            Feature Page Features
          </h1>
          <p className="mt-2 text-slate-600">Manage the feature comparison table for your pricing page</p>
        </div>
      </div>

      {/* Table Settings Form */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">Table Settings</h2>
        
        <form onSubmit={handleSaveTableSettings} className="space-y-6">
          {/* Feature Column Title */}
          <div>
            <label htmlFor="featureColumnTitle" className="block text-sm font-medium text-slate-700">
              Feature Column Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="featureColumnTitle"
              name="featureColumnTitle"
              value={tableSettingsData.featureColumnTitle}
              onChange={handleTableSettingsChange}
              placeholder="e.g., Features"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Standard Plan Title */}
          <div>
            <label htmlFor="standardPlanTitle" className="block text-sm font-medium text-slate-700">
              Standard Plan Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="standardPlanTitle"
              name="standardPlanTitle"
              value={tableSettingsData.standardPlanTitle}
              onChange={handleTableSettingsChange}
              placeholder="e.g., Standard"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Pro Plan Title */}
          <div>
            <label htmlFor="proPlanTitle" className="block text-sm font-medium text-slate-700">
              Pro Plan Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="proPlanTitle"
              name="proPlanTitle"
              value={tableSettingsData.proPlanTitle}
              onChange={handleTableSettingsChange}
              placeholder="e.g., Professional"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Active Status */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={tableSettingsData.isActive}
              onChange={handleTableSettingsChange}
              className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-slate-700">
              Active
            </label>
          </div>

          {/* Save Button */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Features"}
            </button>
          </div>
        </form>
      </div>

      {/* Features List Section */}
      {!isCreatingSection && featuresRecord && (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Features
                <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {featuresRecord.features?.length || 0} {featuresRecord.features?.length === 1 ? "Feature" : "Features"}
                </span>
              </h2>
            </div>
            <button
              onClick={() => openFeatureModal()}
              className="rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus size={18} /> Add Feature
            </button>
          </div>

          {/* Features Table Preview */}
          {featuresRecord.features && featuresRecord.features.length > 0 ? (
            <div className="space-y-4">
              {/* Table Preview */}
              <div className="overflow-x-auto border border-slate-200 rounded-lg mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-4 py-3 text-left font-semibold text-slate-900">
                        {tableSettingsData.featureColumnTitle}
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-900">
                        {tableSettingsData.standardPlanTitle}
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-900">
                        {tableSettingsData.proPlanTitle}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {featuresRecord.features.map((feature, idx) => (
                      <tr key={feature._id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="px-4 py-3 text-slate-900 font-medium">{feature.featureName}</td>
                        <td className="px-4 py-3 text-center text-slate-600">
                          {renderFeatureValue(feature.standardValue, feature.standardIncluded)}
                        </td>
                        <td className="px-4 py-3 text-center text-slate-600">
                          {renderFeatureValue(feature.proValue, feature.proIncluded)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Features List for Editing */}
              <div className="space-y-3">
                {featuresRecord.features.map((feature, idx) => (
                  <div
                    key={feature._id}
                    className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4 bg-white hover:shadow-sm transition-shadow"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-slate-900 break-words">{feature.featureName}</h4>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-600">{tableSettingsData.standardPlanTitle}:</span>
                          <span className="ml-1 font-medium text-slate-900">
                            {renderFeatureValue(feature.standardValue, feature.standardIncluded)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-600">{tableSettingsData.proPlanTitle}:</span>
                          <span className="ml-1 font-medium text-slate-900">
                            {renderFeatureValue(feature.proValue, feature.proIncluded)}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-slate-500">
                        Position: {feature.displayOrder}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 flex-shrink-0">
                      {idx > 0 && (
                        <button
                          onClick={() => handleReorderFeature(feature._id, feature.displayOrder - 1)}
                          disabled={loading}
                          className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Move Up"
                        >
                          <ChevronUp size={18} />
                        </button>
                      )}

                      {idx < featuresRecord.features.length - 1 && (
                        <button
                          onClick={() => handleReorderFeature(feature._id, feature.displayOrder + 1)}
                          disabled={loading}
                          className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Move Down"
                        >
                          <ChevronDown size={18} />
                        </button>
                      )}

                      <button
                        onClick={() => openFeatureModal(feature)}
                        disabled={loading}
                        className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>

                      <button
                        onClick={() => handleDeleteFeature(feature._id)}
                        disabled={loading}
                        className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-slate-600 mb-4">No features added yet</p>
              <button
                onClick={() => openFeatureModal()}
                className="rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                <Plus size={18} /> Add First Feature
              </button>
            </div>
          )}
        </div>
      )}

      {/* Feature Modal */}
      {showFeatureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {isEditingFeature ? "Edit Feature" : "Add New Feature"}
                </h2>
                <button
                  onClick={closeFeatureModal}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSaveFeature} className="space-y-6">
                {/* Feature Name */}
                <div>
                  <label htmlFor="featureName" className="block text-sm font-medium text-slate-700">
                    Feature Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="featureName"
                    name="featureName"
                    value={featureFormData.featureName}
                    onChange={handleFeatureFormChange}
                    placeholder="e.g., Active cases"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Standard Plan Section */}
                <div className="border-b border-slate-200 pb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">
                    {tableSettingsData.standardPlanTitle}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="standardValue" className="block text-sm font-medium text-slate-700">
                        Value
                      </label>
                      <input
                        type="text"
                        id="standardValue"
                        name="standardValue"
                        value={featureFormData.standardValue}
                        onChange={handleFeatureFormChange}
                        placeholder="e.g., Up to 50"
                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="standardIncluded"
                        name="standardIncluded"
                        checked={featureFormData.standardIncluded}
                        onChange={handleFeatureFormChange}
                        className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                      <label htmlFor="standardIncluded" className="text-sm font-medium text-slate-700">
                        Included (show checkmark if no value)
                      </label>
                    </div>
                  </div>
                </div>

                {/* Pro Plan Section */}
                <div className="pb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">
                    {tableSettingsData.proPlanTitle}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="proValue" className="block text-sm font-medium text-slate-700">
                        Value
                      </label>
                      <input
                        type="text"
                        id="proValue"
                        name="proValue"
                        value={featureFormData.proValue}
                        onChange={handleFeatureFormChange}
                        placeholder="e.g., Unlimited"
                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="proIncluded"
                        name="proIncluded"
                        checked={featureFormData.proIncluded}
                        onChange={handleFeatureFormChange}
                        className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                      <label htmlFor="proIncluded" className="text-sm font-medium text-slate-700">
                        Included (show checkmark if no value)
                      </label>
                    </div>
                  </div>
                </div>

                {/* Display Order */}
                <div>
                  <label htmlFor="displayOrder" className="block text-sm font-medium text-slate-700">
                    Display Order
                  </label>
                  <input
                    type="number"
                    id="displayOrder"
                    name="displayOrder"
                    value={featureFormData.displayOrder}
                    onChange={handleFeatureFormChange}
                    placeholder="0"
                    min="0"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <p className="mt-1 text-xs text-slate-500">Lower numbers appear first</p>
                </div>

                {/* Modal Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Saving..." : isEditingFeature ? "Update Feature" : "Add Feature"}
                  </button>
                  <button
                    type="button"
                    onClick={closeFeatureModal}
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

export default PricingPageFeatures;
