import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as comparisonApi from "../../services/Homepage services/homeProblemSolutionComparisonApi";
import { toast } from "../../utils/toast";
import { Trash2, Edit2 } from "lucide-react";

const ProblemSolutionComparison = () => {
  const { token } = useAuth();
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    problem: "",
    solution: "",
    displayOrder: 0,
  });

  // Fetch all comparisons on mount
  useEffect(() => {
    if (token) {
      fetchComparisons();
    }
  }, [token]);

  const fetchComparisons = async () => {
    try {
      setFetching(true);
      const response = await comparisonApi.getAllProblemSolutionComparisons(token);
      setComparisons(response.data || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch problem solution comparisons");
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
    if (!formData.problem.trim()) {
      toast.error("Problem is required");
      return false;
    }
    if (!formData.solution.trim()) {
      toast.error("Solution is required");
      return false;
    }
    if (formData.displayOrder === undefined || formData.displayOrder === null || formData.displayOrder === "") {
      toast.error("Display Order is required");
      return false;
    }
    if (isNaN(formData.displayOrder)) {
      toast.error("Display Order must be a valid number");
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
        problem: formData.problem.trim(),
        solution: formData.solution.trim(),
        displayOrder: parseInt(formData.displayOrder),
      };

      if (editingId) {
        // Update existing
        const response = await comparisonApi.updateProblemSolutionComparison(editingId, payload, token);
        // Update the item in the list
        const updatedComparisons = comparisons.map(c => c._id === editingId ? response.data : c);
        // Sort by displayOrder
        updatedComparisons.sort((a, b) => a.displayOrder - b.displayOrder);
        setComparisons(updatedComparisons);
        toast.success("Problem solution comparison updated successfully");
        resetForm();
      } else {
        // Create new
        const response = await comparisonApi.createProblemSolutionComparison(payload, token);
        // Add new item to the list
        const updatedComparisons = [...comparisons, response.data];
        // Sort by displayOrder
        updatedComparisons.sort((a, b) => a.displayOrder - b.displayOrder);
        setComparisons(updatedComparisons);
        toast.success("Problem solution comparison created successfully");
        resetForm();
      }
    } catch (error) {
      toast.error(error.message || "Failed to save problem solution comparison");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      problem: "",
      solution: "",
      displayOrder: 0,
    });
    setEditingId(null);
  };

  const handleEdit = (comparison) => {
    try {
      setEditingId(comparison._id);
      setFormData({
        problem: comparison.problem || "",
        solution: comparison.solution || "",
        displayOrder: comparison.displayOrder || 0,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast.error("Failed to load comparison for editing");
      console.error("Edit error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await comparisonApi.deleteProblemSolutionComparison(id, token);
      toast.success("Problem solution comparison deleted successfully");
      // Remove from list
      setComparisons(comparisons.filter(c => c._id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete problem solution comparison");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Problem Solution Comparison</h1>
        <p className="mt-2 text-slate-600">Create, edit, and manage problem solution comparisons</p>
      </div>

      {/* Add New Problem & Solution Form */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">
          {editingId ? "Edit Problem & Solution" : "Add New Problem & Solution"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Problem */}
          <div>
            <label htmlFor="problem" className="block text-sm font-medium text-slate-700">
              Problem (Required)
            </label>
            <textarea
              id="problem"
              name="problem"
              value={formData.problem}
              onChange={handleInputChange}
              placeholder="Enter problem description"
              rows={4}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          {/* Solution */}
          <div>
            <label htmlFor="solution" className="block text-sm font-medium text-slate-700">
              Solution (Required)
            </label>
            <textarea
              id="solution"
              name="solution"
              value={formData.solution}
              onChange={handleInputChange}
              placeholder="Enter solution description"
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

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : editingId ? "Update Problem & Solution" : "Add Problem & Solution"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="rounded-lg border border-slate-300 px-6 py-2 font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Created Problem & Solution List */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">Created Problem & Solution</h2>

        {fetching ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-slate-600">Loading problem solution comparisons...</p>
          </div>
        ) : comparisons.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-slate-600">No problem and solution entries added yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {comparisons.map((comparison) => (
              <div
                key={comparison._id}
                className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                {/* Content */}
                <div className="space-y-3">
                  {/* Problem */}
                  <div className="rounded-lg bg-white p-3 border border-slate-200">
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Problem</p>
                    <p className="text-sm text-slate-900 whitespace-pre-wrap">{comparison.problem}</p>
                  </div>

                  {/* Solution */}
                  <div className="rounded-lg bg-white p-3 border border-slate-200">
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Solution</p>
                    <p className="text-sm text-slate-900 whitespace-pre-wrap">{comparison.solution}</p>
                  </div>

                  {/* Display Order */}
                  <div className="rounded-lg bg-white p-3 border border-slate-200">
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-2">Display Order</p>
                    <p className="text-sm text-slate-900">{comparison.displayOrder}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => handleEdit(comparison)}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Edit2 size={16} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(comparison._id)}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>

                {/* Delete Confirmation */}
                {showDeleteConfirm === comparison._id && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="rounded-lg bg-white p-6 shadow-lg max-w-sm w-full">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        Delete Problem & Solution?
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Are you sure you want to delete this problem and solution entry? This action cannot be undone.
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
                          onClick={() => handleDelete(comparison._id)}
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
      </div>
    </div>
  );
};

export default ProblemSolutionComparison;
