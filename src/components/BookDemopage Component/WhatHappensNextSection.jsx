import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as whatHappensNextApi from "../../services/BookDemopage services/whatHappensNextApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, Plus, X } from "lucide-react";

const WhatHappensNextSection = () => {
  const { token } = useAuth();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    sectionTitle: "",
    steps: [{ text: "" }],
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
      const response = await whatHappensNextApi.getWhatHappensNext(token);
      if (response.data) {
        setRecord(response.data);
        setFormData({
          sectionTitle: response.data.sectionTitle || "",
          steps: response.data.steps || [{ text: "" }],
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

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.steps];
    newSteps[index].text = value;
    setFormData((prev) => ({
      ...prev,
      steps: newSteps,
    }));
  };

  const handleAddStep = () => {
    setFormData((prev) => ({
      ...prev,
      steps: [...prev.steps, { text: "" }],
    }));
  };

  const handleRemoveStep = (index) => {
    if (formData.steps.length > 1) {
      setFormData((prev) => ({
        ...prev,
        steps: prev.steps.filter((_, i) => i !== index),
      }));
    } else {
      toast.error("At least one step is required");
    }
  };

  const validateForm = () => {
    if (!formData.sectionTitle.trim()) {
      toast.error("Section title is required");
      return false;
    }
    if (formData.steps.length === 0) {
      toast.error("At least one step is required");
      return false;
    }
    for (let i = 0; i < formData.steps.length; i++) {
      if (!formData.steps[i].text.trim()) {
        toast.error(`Step ${i + 1} text is required`);
        return false;
      }
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      sectionTitle: "",
      steps: [{ text: "" }],
    });
    setShowModal(true);
  };

  const handleOpenEditModal = () => {
    if (!record) return;
    setIsEditing(true);
    setFormData({
      sectionTitle: record.sectionTitle || "",
      steps: record.steps || [{ text: "" }],
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormData({
      sectionTitle: "",
      steps: [{ text: "" }],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prevent duplicate creation if record already exists
    if (!isEditing && record) {
      toast.error("What Happens Next section already exists");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        sectionTitle: formData.sectionTitle.trim(),
        steps: formData.steps.map((step) => ({
          text: step.text.trim(),
        })),
      };

      let response;
      if (isEditing && record) {
        // Update existing record
        response = await whatHappensNextApi.updateWhatHappensNext(
          record._id,
          payload,
          token
        );
        toast.success("What Happens Next section updated successfully");
      } else {
        // Create new record
        response = await whatHappensNextApi.createWhatHappensNext(
          payload,
          token
        );
        toast.success("What Happens Next section created successfully");
      }

      // Update record
      setRecord(response.data);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save what happens next section");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!record) return;

    if (!window.confirm("Are you sure you want to delete this What Happens Next section?")) {
      return;
    }

    try {
      setLoading(true);
      await whatHappensNextApi.deleteWhatHappensNext(record._id, token);
      toast.success("What Happens Next section deleted successfully");
      setRecord(null);
      setFormData({
        sectionTitle: "",
        steps: [{ text: "" }],
      });
    } catch (error) {
      toast.error(error.message || "Failed to delete what happens next section");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6 border-b border-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">What Happens Next</h2>
          <p className="mt-1 text-sm text-slate-600">Manage what happens next section content</p>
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
          <p className="text-slate-600">Loading what happens next section...</p>
        </div>
      ) : record ? (
        /* Record Display */
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{record.sectionTitle}</h3>
            {record.steps && record.steps.length > 0 && (
              <ol className="mt-4 space-y-2">
                {record.steps.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 font-semibold text-blue-600">{index + 1}.</span>
                    <span className="text-sm text-slate-700">{step.text}</span>
                  </li>
                ))}
              </ol>
            )}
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
          <p className="text-slate-600">No what happens next content found.</p>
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
                  {isEditing ? "Edit What Happens Next" : "Create What Happens Next"}
                </h2>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Section Title */}
                <div>
                  <label htmlFor="sectionTitle" className="block text-sm font-medium text-slate-700">
                    Section Title (Required)
                  </label>
                  <input
                    type="text"
                    id="sectionTitle"
                    name="sectionTitle"
                    value={formData.sectionTitle}
                    onChange={handleInputChange}
                    placeholder="Enter section title"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Steps */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Steps (Required) - At least one step
                  </label>
                  <div className="space-y-3">
                    {formData.steps.map((step, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <span className="flex-shrink-0 font-semibold text-blue-600 pt-2">{index + 1}.</span>
                        <div className="flex-1">
                          <textarea
                            value={step.text}
                            onChange={(e) => handleStepChange(index, e.target.value)}
                            placeholder={`Enter step ${index + 1}`}
                            rows={2}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            required
                          />
                        </div>
                        {formData.steps.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveStep(index)}
                            className="flex-shrink-0 rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors"
                            title="Remove step"
                          >
                            <X size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="mt-3 flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <Plus size={16} />
                    Add Step
                  </button>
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

export default WhatHappensNextSection;
