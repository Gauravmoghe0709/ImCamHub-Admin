import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as howItWorksProcessApi from "../../services/Solutionspage services/howItWorksProcessApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2 } from "lucide-react";

const MAX_PROCESSES = 3;
const STEP_NUMBERS = ["01", "02", "03"];

const HowItWorksProcess = () => {
  const { token } = useAuth();
  const [processes, setProcesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    step_number: "01",
    display_order: 1,
    is_active: true,
  });

  const [currentProcess, setCurrentProcess] = useState(null);

  // Fetch existing processes on mount
  useEffect(() => {
    if (token) {
      fetchProcesses();
    }
  }, [token]);

  const fetchProcesses = async () => {
    try {
      setFetching(true);
      const response = await howItWorksProcessApi.getHowItWorksProcesses(token);
      const processesData = response.data || [];
      setProcesses(processesData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch how it works processes");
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
    if (!formData.step_number) {
      toast.error("Step Number is required");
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

    // Check if step_number is unique (only when creating or when changing existing)
    const stepExists = processes.some(
      (p) => p.step_number === formData.step_number && (!isEditing || p._id !== currentProcess._id)
    );
    if (stepExists) {
      toast.error("This Step Number is already used");
      return false;
    }

    return true;
  };

  const handleOpenCreateModal = () => {
    // Safety check: prevent opening if already at max
    if (processes.length >= MAX_PROCESSES) {
      toast.error(`Maximum ${MAX_PROCESSES} process steps allowed`);
      return;
    }

    setIsEditing(false);
    setCurrentProcess(null);
    setFormData({
      title: "",
      description: "",
      step_number: "01",
      display_order: processes.length + 1,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (process) => {
    setIsEditing(true);
    setCurrentProcess(process);
    setFormData({
      title: process.title || "",
      description: process.description || "",
      step_number: process.step_number || "01",
      display_order: process.display_order || 1,
      is_active: process.is_active !== undefined ? process.is_active : true,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentProcess(null);
    setFormData({
      title: "",
      description: "",
      step_number: "01",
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

      // Triple-check: prevent creating 4th process
      if (!isEditing && processes.length >= MAX_PROCESSES) {
        toast.error(`Maximum ${MAX_PROCESSES} process steps allowed`);
        setLoading(false);
        return;
      }

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        step_number: formData.step_number,
        display_order: Number(formData.display_order),
        is_active: formData.is_active,
      };

      if (isEditing && currentProcess) {
        // Update existing process
        await howItWorksProcessApi.updateHowItWorksProcess(
          currentProcess._id,
          payload,
          token
        );
        toast.success("How It Works Process updated successfully");
      } else {
        // Create new process
        await howItWorksProcessApi.createHowItWorksProcess(payload, token);
        toast.success("How It Works Process created successfully");
      }

      // Refresh processes list
      await fetchProcesses();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save how it works process");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (process) => {
    if (!window.confirm("Are you sure you want to delete this How It Works Process?")) {
      return;
    }

    try {
      setLoading(true);
      await howItWorksProcessApi.deleteHowItWorksProcess(process._id, token);
      toast.success("How It Works Process deleted successfully");
      await fetchProcesses();
    } catch (error) {
      toast.error(error.message || "Failed to delete how it works process");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (process) => {
    try {
      setLoading(true);
      const newStatus = !process.is_active;
      await howItWorksProcessApi.updateHowItWorksProcess(
        process._id,
        { is_active: newStatus },
        token
      );
      toast.success(
        `How It Works Process ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchProcesses();
    } catch (error) {
      toast.error(error.message || "Failed to toggle how it works process status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const isMaxProcesses = processes.length >= MAX_PROCESSES;
  const processCountLabel = processes.length === 1 ? "1 Process" : `${processes.length} Processes`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              How It Works Process
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {processCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage how it works process steps (Maximum {MAX_PROCESSES})</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            disabled={isMaxProcesses}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              isMaxProcesses
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            + Add Process
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading how it works processes...</p>
        </div>
      ) : processes.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No how it works processes yet. Create one to get started.</p>
        </div>
      ) : (
        /* Processes List */
        <div className="space-y-4">
          {processes.map((process) => (
            <div
              key={process._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <span className="text-sm font-bold text-blue-600">
                        {process.step_number}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-slate-900 break-words">
                        {process.title}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium mt-1 ${
                          process.is_active
                            ? "bg-green-50 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {process.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 break-words">
                    {process.description}
                  </p>
                  <div className="mt-3 text-xs text-slate-500">
                    Display Order: {process.display_order}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(process)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(process)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      process.is_active
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {process.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(process)}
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
                  {isEditing ? "Edit How It Works Process" : "Create How It Works Process"}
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
                    placeholder="Enter process title"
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
                    placeholder="Enter process description"
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    required
                  />
                </div>

                {/* Step Number */}
                <div>
                  <label htmlFor="step_number" className="block text-sm font-medium text-slate-700">
                    Step Number (Required)
                  </label>
                  <select
                    id="step_number"
                    name="step_number"
                    value={formData.step_number}
                    onChange={handleInputChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  >
                    {STEP_NUMBERS.map((step) => (
                      <option key={step} value={step}>
                        {step}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-slate-500">Select a unique step number</p>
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
                    {loading ? "Saving..." : isEditing ? "Update Process" : "Create Process"}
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

export default HowItWorksProcess;
