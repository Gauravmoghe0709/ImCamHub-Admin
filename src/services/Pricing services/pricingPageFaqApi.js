const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

/**
 * Create FAQ
 * @param {Object} payload - Contains question, answer
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingPageFaq = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faqs`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all FAQs
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQs array
 */
export const getPricingPageFaqs = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faqs`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get FAQ by ID
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQ data
 */
export const getPricingPageFaqById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faqs/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update FAQ
 * @param {string} id - FAQ ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingPageFaq = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faqs/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete FAQ
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deletePricingPageFaq = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faqs/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
