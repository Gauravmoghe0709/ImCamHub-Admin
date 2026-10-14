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
 * Create FAQ Header
 * @param {Object} payload - Contains title, highlightedText
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingPageFaqHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faq-header`, {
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
      throw new Error(data.message || "Failed to create FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get FAQ Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQ header data
 */
export const getPricingPageFaqHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faq-header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update FAQ Header
 * @param {string} id - FAQ Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingPageFaqHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faq-header/${id}`, {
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
      throw new Error(data.message || "Failed to update FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete FAQ Header
 * @param {string} id - FAQ Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deletePricingPageFaqHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/faq-header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
