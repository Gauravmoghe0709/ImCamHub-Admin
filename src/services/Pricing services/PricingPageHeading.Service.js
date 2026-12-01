const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

/**
 * Create Pricing Page Heading
 * @param {Object} payload - { eyebrowText, heading, highlightedText, description, isActive }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingPageHeading = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/heading`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create pricing page heading");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Pricing Page Heading (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with heading data
 */
export const getPricingPageHeading = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/heading`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      // 404 is acceptable - heading doesn't exist yet
      if (response.status === 404) {
        return { success: false, data: null };
      }
      throw new Error(data.message || "Failed to fetch pricing page heading");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Pricing Page Heading
 * @param {Object} payload - { eyebrowText, heading, highlightedText, description, isActive }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingPageHeading = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/heading`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update pricing page heading");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
