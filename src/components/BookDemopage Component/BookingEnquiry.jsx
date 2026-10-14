import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as bookingEnquiryApi from "../../services/BookDemopage services/bookingEnquiryApi";
import { toast } from "../../utils/toast";
import { Eye, Trash2 } from "lucide-react";

const ALLOWED_STATUSES = ["New", "Contacted", "Scheduled", "Completed", "Cancelled"];

const BookingEnquiry = () => {
  const { token } = useAuth();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Fetch enquiries on mount
  useEffect(() => {
    if (token) {
      fetchEnquiries();
    }
  }, [token]);

  const fetchEnquiries = async () => {
    try {
      setFetching(true);
      const response = await bookingEnquiryApi.getAllBookingEnquiries(token);
      const enquiriesData = response.data || [];
      setEnquiries(enquiriesData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch booking enquiries");
      console.error("Fetch error:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleViewEnquiry = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedEnquiry(null);
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedEnquiry) return;

    if (selectedEnquiry.status === newStatus) {
      toast.info("Status is already set to this value");
      return;
    }

    try {
      setUpdatingStatus(true);
      await bookingEnquiryApi.updateBookingEnquiryStatus(
        selectedEnquiry._id,
        newStatus,
        token
      );
      toast.success("Status updated successfully");

      // Update the selected enquiry
      setSelectedEnquiry((prev) => ({
        ...prev,
        status: newStatus,
      }));

      // Update the enquiries list
      setEnquiries((prev) =>
        prev.map((e) =>
          e._id === selectedEnquiry._id ? { ...e, status: newStatus } : e
        )
      );
    } catch (error) {
      toast.error(error.message || "Failed to update status");
      console.error("Status update error:", error);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async (enquiry) => {
    if (!window.confirm("Are you sure you want to delete this booking enquiry?")) {
      return;
    }

    try {
      setLoading(true);
      await bookingEnquiryApi.deleteBookingEnquiry(enquiry._id, token);
      toast.success("Booking enquiry deleted successfully");

      // Close modal if the deleted enquiry was selected
      if (selectedEnquiry?._id === enquiry._id) {
        handleCloseModal();
      }

      // Update the enquiries list
      setEnquiries((prev) => prev.filter((e) => e._id !== enquiry._id));
    } catch (error) {
      toast.error(error.message || "Failed to delete booking enquiry");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Invalid date";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-50 text-blue-700";
      case "Contacted":
        return "bg-yellow-50 text-yellow-700";
      case "Scheduled":
        return "bg-purple-50 text-purple-700";
      case "Completed":
        return "bg-green-50 text-green-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-slate-50 text-slate-700";
    }
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Booking Enquiry</h1>
        <p className="mt-2 text-slate-600">Manage book demo enquiries from prospects</p>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading booking enquiries...</p>
        </div>
      ) : enquiries.length > 0 ? (
        /* Enquiries List */
        <div className="space-y-4">
          {enquiries.map((enquiry) => (
            <div
              key={enquiry._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3 flex-wrap">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 break-words">
                        {enquiry.fullName}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{enquiry.workEmail}</p>
                      <p className="mt-1 text-sm text-slate-600">{enquiry.phoneNumber}</p>
                      <p className="mt-1 text-sm text-slate-600">{enquiry.firmName}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                          enquiry.status
                        )}`}
                      >
                        {enquiry.status}
                      </span>
                      <p className="mt-2 text-xs text-slate-500">
                        {formatDate(enquiry.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleViewEnquiry(enquiry)}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors"
                    title="View details"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(enquiry)}
                    disabled={loading}
                    className="rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Delete enquiry"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No booking enquiries found.</p>
        </div>
      )}

      {/* Detail Modal */}
      {showModal && selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white">
            <div className="p-6">
              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Booking Enquiry Details</h2>
                <button
                  onClick={handleCloseModal}
                  className="text-slate-500 hover:text-slate-700 transition-colors"
                  title="Close"
                >
                  ✕
                </button>
              </div>

              {/* Modal Content */}
              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Full Name</label>
                  <p className="mt-1 text-slate-900">{selectedEnquiry.fullName}</p>
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Work Email</label>
                  <p className="mt-1 text-slate-900 break-all">{selectedEnquiry.workEmail}</p>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone Number</label>
                  <p className="mt-1 text-slate-900">{selectedEnquiry.phoneNumber}</p>
                </div>

                {/* Firm Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Firm Name</label>
                  <p className="mt-1 text-slate-900">{selectedEnquiry.firmName}</p>
                </div>

                {/* Firm Size */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Firm Size</label>
                  <p className="mt-1 text-slate-900">{selectedEnquiry.firmSize}</p>
                </div>

                {/* Preferred Date */}
                {selectedEnquiry.preferredDate && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Preferred Date</label>
                    <p className="mt-1 text-slate-900">
                      {formatDate(selectedEnquiry.preferredDate)}
                    </p>
                  </div>
                )}

                {/* Preferred Time */}
                {selectedEnquiry.preferredTime && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Preferred Time</label>
                    <p className="mt-1 text-slate-900">{selectedEnquiry.preferredTime}</p>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Message</label>
                  <p className="mt-1 text-slate-900 whitespace-pre-wrap break-words">
                    {selectedEnquiry.message}
                  </p>
                </div>

                {/* Status */}
                <div className="border-t border-slate-200 pt-6">
                  <label className="block text-sm font-medium text-slate-700 mb-3">Status</label>
                  <div className="flex flex-wrap gap-2">
                    {ALLOWED_STATUSES.map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(status)}
                        disabled={updatingStatus || loading}
                        className={`rounded-lg px-4 py-2 font-medium text-sm transition-colors ${
                          selectedEnquiry.status === status
                            ? "bg-blue-600 text-white shadow-md"
                            : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Metadata */}
                <div className="border-t border-slate-200 pt-6 space-y-2 text-xs text-slate-600">
                  <p>Created: {new Date(selectedEnquiry.createdAt).toLocaleString()}</p>
                  <p>Last Updated: {new Date(selectedEnquiry.updatedAt).toLocaleString()}</p>
                  <p>Enquiry ID: {selectedEnquiry._id}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => handleDelete(selectedEnquiry)}
                    disabled={loading}
                    className="flex-1 rounded-lg border border-red-300 px-4 py-2 font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Deleting..." : "Delete Enquiry"}
                  </button>
                  <button
                    onClick={handleCloseModal}
                    className="flex-1 rounded-lg bg-slate-100 px-4 py-2 font-medium text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingEnquiry;
