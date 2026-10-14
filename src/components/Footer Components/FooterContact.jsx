import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as footerContactApi from "../../services/Footerpage services/footerContactApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, Plus, X } from "lucide-react";

const FooterContact = () => {
  const { token } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    sectionTitle: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    socialLinks: [],
    isActive: true,
  });

  // New social link state
  const [newSocialLink, setNewSocialLink] = useState({
    platform: "",
    url: "",
    displayOrder: 1,
  });

  const [currentContact, setCurrentContact] = useState(null);

  // Fetch existing contacts on mount
  useEffect(() => {
    if (token) {
      fetchContacts();
    }
  }, [token]);

  const fetchContacts = async () => {
    try {
      setFetching(true);
      const response = await footerContactApi.getFooterContact(token);
      const contactsData = response.data || [];
      setContacts(contactsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch footer contacts");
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

  const handleSocialLinkInputChange = (e) => {
    const { name, value } = e.target;
    setNewSocialLink((prev) => ({
      ...prev,
      [name]: name === "displayOrder" ? parseInt(value, 10) || 1 : value,
    }));
  };

  const addSocialLink = () => {
    if (!newSocialLink.platform.trim()) {
      toast.error("Platform is required");
      return;
    }
    if (!newSocialLink.url.trim()) {
      toast.error("Social link URL is required");
      return;
    }

    const socialLink = {
      platform: newSocialLink.platform.trim(),
      url: newSocialLink.url.trim(),
      displayOrder: newSocialLink.displayOrder,
    };

    setFormData((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, socialLink],
    }));

    // Reset new social link form
    setNewSocialLink({
      platform: "",
      url: "",
      displayOrder: formData.socialLinks.length + 1,
    });
  };

  const removeSocialLink = (index) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    if (!formData.sectionTitle.trim()) {
      toast.error("Section Title is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentContact(null);
    setFormData({
      sectionTitle: "",
      email: "",
      phone: "",
      website: "",
      address: "",
      socialLinks: [],
      isActive: true,
    });
    setNewSocialLink({
      platform: "",
      url: "",
      displayOrder: 1,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (contact) => {
    setIsEditing(true);
    setCurrentContact(contact);
    setFormData({
      sectionTitle: contact.sectionTitle || "",
      email: contact.email || "",
      phone: contact.phone || "",
      website: contact.website || "",
      address: contact.address || "",
      socialLinks: contact.socialLinks || [],
      isActive: contact.isActive !== undefined ? contact.isActive : true,
    });
    setNewSocialLink({
      platform: "",
      url: "",
      displayOrder: (contact.socialLinks || []).length + 1,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentContact(null);
    setFormData({
      sectionTitle: "",
      email: "",
      phone: "",
      website: "",
      address: "",
      socialLinks: [],
      isActive: true,
    });
    setNewSocialLink({
      platform: "",
      url: "",
      displayOrder: 1,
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
        sectionTitle: formData.sectionTitle.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        website: formData.website.trim(),
        address: formData.address.trim(),
        socialLinks: formData.socialLinks,
        isActive: formData.isActive,
      };

      if (isEditing && currentContact) {
        // Update existing contact
        await footerContactApi.updateFooterContact(currentContact._id, payload, token);
        toast.success("Footer Contact updated successfully");
      } else {
        // Create new contact
        await footerContactApi.createFooterContact(payload, token);
        toast.success("Footer Contact created successfully");
      }

      // Refresh contacts list
      await fetchContacts();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save footer contact");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (contact) => {
    if (!window.confirm("Are you sure you want to delete this Footer Contact?")) {
      return;
    }

    try {
      setLoading(true);
      await footerContactApi.deleteFooterContact(contact._id, token);
      toast.success("Footer Contact deleted successfully");
      await fetchContacts();
    } catch (error) {
      toast.error(error.message || "Failed to delete footer contact");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (contact) => {
    try {
      setLoading(true);
      const newStatus = !contact.isActive;
      const payload = {
        sectionTitle: contact.sectionTitle,
        email: contact.email || "",
        phone: contact.phone || "",
        website: contact.website || "",
        address: contact.address || "",
        socialLinks: contact.socialLinks || [],
        isActive: newStatus,
      };
      await footerContactApi.updateFooterContact(contact._id, payload, token);
      toast.success(
        `Footer Contact ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchContacts();
    } catch (error) {
      toast.error(error.message || "Failed to toggle footer contact status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const contactCountLabel = contacts.length === 1 ? "1 Contact" : `${contacts.length} Contacts`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Footer Contact
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {contactCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage footer contact section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Contact
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading footer contacts...</p>
        </div>
      ) : contacts.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No footer contacts yet. Create one to get started.</p>
        </div>
      ) : (
        /* Contacts List */
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 break-words">
                    {contact.sectionTitle}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-slate-600">
                    {contact.email && <p className="break-words">Email: {contact.email}</p>}
                    {contact.phone && <p className="break-words">Phone: {contact.phone}</p>}
                    {contact.website && <p className="break-words">Website: {contact.website}</p>}
                    {contact.address && <p className="break-words">Address: {contact.address}</p>}
                  </div>
                  {contact.socialLinks && contact.socialLinks.length > 0 && (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs font-medium text-slate-500">Social Links:</p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {contact.socialLinks.map((link, idx) => (
                          <li key={idx} className="break-words">
                            • {link.platform}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        contact.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {contact.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(contact)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(contact)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      contact.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {contact.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(contact)}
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
                  {isEditing ? "Edit Footer Contact" : "Create Footer Contact"}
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
                    placeholder="Enter section title (e.g., Contact Us)"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                    Phone (Optional)
                  </label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Website */}
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-slate-700">
                    Website (Optional)
                  </label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="Enter website URL"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Address */}
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-slate-700">
                    Address (Optional)
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter physical address"
                    rows={3}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                {/* Social Links Section */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Social Links
                  </label>

                  {/* Add Social Link Form */}
                  <div className="mb-4 p-4 border border-slate-200 rounded-lg bg-slate-50 space-y-3">
                    <input
                      type="text"
                      name="platform"
                      value={newSocialLink.platform}
                      onChange={handleSocialLinkInputChange}
                      placeholder="Platform (e.g., Facebook, Twitter)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <input
                      type="text"
                      name="url"
                      value={newSocialLink.url}
                      onChange={handleSocialLinkInputChange}
                      placeholder="Social link URL"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <input
                      type="number"
                      name="displayOrder"
                      value={newSocialLink.displayOrder}
                      onChange={handleSocialLinkInputChange}
                      placeholder="Display Order"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={addSocialLink}
                      className="w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                    >
                      <Plus size={16} className="inline mr-1" /> Add Social Link
                    </button>
                  </div>

                  {/* Social Links List */}
                  {formData.socialLinks.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {formData.socialLinks.map((link, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 break-words">{link.platform}</p>
                            <p className="text-xs text-slate-500 break-all">{link.url}</p>
                            <p className="text-xs text-slate-500 mt-1">Order: {link.displayOrder}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeSocialLink(idx)}
                            className="ml-2 rounded-lg border border-red-300 p-2 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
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
                    {loading ? "Saving..." : isEditing ? "Update Contact" : "Create Contact"}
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

export default FooterContact;
