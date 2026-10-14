import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import * as footerProductApi from "../../services/Footerpage services/footerProductApi";
import { toast } from "../../utils/toast";
import { Edit2, Trash2, Plus, X } from "lucide-react";

const FooterProduct = () => {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    sectionTitle: "",
    links: [],
    isActive: true,
  });

  // New link state
  const [newLink, setNewLink] = useState({
    label: "",
    url: "",
    displayOrder: 1,
  });

  const [currentProduct, setCurrentProduct] = useState(null);

  // Fetch existing products on mount
  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token]);

  const fetchProducts = async () => {
    try {
      setFetching(true);
      const response = await footerProductApi.getFooterProduct(token);
      const productsData = response.data || [];
      setProducts(productsData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch footer products");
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

  const handleLinkInputChange = (e) => {
    const { name, value } = e.target;
    setNewLink((prev) => ({
      ...prev,
      [name]: name === "displayOrder" ? parseInt(value, 10) || 1 : value,
    }));
  };

  const addLink = () => {
    if (!newLink.label.trim()) {
      toast.error("Link label is required");
      return;
    }
    if (!newLink.url.trim()) {
      toast.error("Link URL is required");
      return;
    }

    const link = {
      label: newLink.label.trim(),
      url: newLink.url.trim(),
      displayOrder: newLink.displayOrder,
    };

    setFormData((prev) => ({
      ...prev,
      links: [...prev.links, link],
    }));

    // Reset new link form
    setNewLink({
      label: "",
      url: "",
      displayOrder: formData.links.length + 1,
    });
  };

  const removeLink = (index) => {
    setFormData((prev) => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    if (!formData.sectionTitle.trim()) {
      toast.error("Section Title is required");
      return false;
    }
    if (formData.links.length === 0) {
      toast.error("At least one link is required");
      return false;
    }
    return true;
  };

  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setCurrentProduct(null);
    setFormData({
      sectionTitle: "",
      links: [],
      isActive: true,
    });
    setNewLink({
      label: "",
      url: "",
      displayOrder: 1,
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (product) => {
    setIsEditing(true);
    setCurrentProduct(product);
    setFormData({
      sectionTitle: product.sectionTitle || "",
      links: product.links || [],
      isActive: product.isActive !== undefined ? product.isActive : true,
    });
    setNewLink({
      label: "",
      url: "",
      displayOrder: (product.links || []).length + 1,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentProduct(null);
    setFormData({
      sectionTitle: "",
      links: [],
      isActive: true,
    });
    setNewLink({
      label: "",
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
        links: formData.links,
        isActive: formData.isActive,
      };

      if (isEditing && currentProduct) {
        // Update existing product
        await footerProductApi.updateFooterProduct(currentProduct._id, payload, token);
        toast.success("Footer Product updated successfully");
      } else {
        // Create new product
        await footerProductApi.createFooterProduct(payload, token);
        toast.success("Footer Product created successfully");
      }

      // Refresh products list
      await fetchProducts();
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save footer product");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm("Are you sure you want to delete this Footer Product?")) {
      return;
    }

    try {
      setLoading(true);
      await footerProductApi.deleteFooterProduct(product._id, token);
      toast.success("Footer Product deleted successfully");
      await fetchProducts();
    } catch (error) {
      toast.error(error.message || "Failed to delete footer product");
      console.error("Delete error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (product) => {
    try {
      setLoading(true);
      const newStatus = !product.isActive;
      const payload = {
        sectionTitle: product.sectionTitle,
        links: product.links || [],
        isActive: newStatus,
      };
      await footerProductApi.updateFooterProduct(product._id, payload, token);
      toast.success(
        `Footer Product ${newStatus ? "activated" : "deactivated"} successfully`
      );
      await fetchProducts();
    } catch (error) {
      toast.error(error.message || "Failed to toggle footer product status");
      console.error("Toggle error:", error);
    } finally {
      setLoading(false);
    }
  };

  const productCountLabel = products.length === 1 ? "1 Product" : `${products.length} Products`;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Footer Product
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {productCountLabel}
              </span>
            </h1>
            <p className="mt-2 text-slate-600">Manage footer product section</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Add Product
          </button>
        </div>
      </div>

      {/* Loading State */}
      {fetching ? (
        <div className="flex h-40 items-center justify-center">
          <p className="text-slate-600">Loading footer products...</p>
        </div>
      ) : products.length === 0 ? (
        /* Empty State */
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-600">No footer products yet. Create one to get started.</p>
        </div>
      ) : (
        /* Products List */
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 break-words">
                    {product.sectionTitle}
                  </h3>
                  {product.links && product.links.length > 0 && (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs font-medium text-slate-500">Links:</p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {product.links.map((link, idx) => (
                          <li key={idx} className="break-words">
                            • {link.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        product.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(product)}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(product)}
                    disabled={loading}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      product.isActive
                        ? "border-slate-300 text-slate-600 hover:bg-slate-50"
                        : "border-green-300 text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {product.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(product)}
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
                  {isEditing ? "Edit Footer Product" : "Create Footer Product"}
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
                    placeholder="Enter section title (e.g., Products)"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                {/* Links Section */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Links
                  </label>

                  {/* Add Link Form */}
                  <div className="mb-4 p-4 border border-slate-200 rounded-lg bg-slate-50 space-y-3">
                    <input
                      type="text"
                      name="label"
                      value={newLink.label}
                      onChange={handleLinkInputChange}
                      placeholder="Link label (e.g., Features)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <input
                      type="text"
                      name="url"
                      value={newLink.url}
                      onChange={handleLinkInputChange}
                      placeholder="Link URL (e.g., https://example.com)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <input
                      type="number"
                      name="displayOrder"
                      value={newLink.displayOrder}
                      onChange={handleLinkInputChange}
                      placeholder="Display Order"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={addLink}
                      className="w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                    >
                      <Plus size={16} className="inline mr-1" /> Add Link
                    </button>
                  </div>

                  {/* Links List */}
                  {formData.links.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {formData.links.map((link, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 break-words">{link.label}</p>
                            <p className="text-xs text-slate-500 break-all">{link.url}</p>
                            <p className="text-xs text-slate-500 mt-1">Order: {link.displayOrder}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLink(idx)}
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
                    {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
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

export default FooterProduct;
