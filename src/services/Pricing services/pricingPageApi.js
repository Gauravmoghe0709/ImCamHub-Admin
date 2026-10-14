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
 * Get Pricing Page data (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with pricing page data
 */
export const getPricingPageAdmin = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch pricing page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Pricing Page
 * @param {FormData} payload - Contains badgeText, title, description, pricingLabel, price, image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingPage = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create pricing page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Pricing Page
 * @param {string} id - Pricing Page ID
 * @param {FormData} payload - Contains fields to update (including image file if changed)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingPage = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update pricing page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Pricing Page
 * @param {string} id - Pricing Page ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deletePricingPage = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete pricing page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
