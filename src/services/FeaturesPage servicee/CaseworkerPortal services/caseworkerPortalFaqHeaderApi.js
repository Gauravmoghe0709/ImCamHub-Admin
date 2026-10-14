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
 * Get Caseworker Portal FAQ Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCaseworkerPortalFaqHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faq-header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Caseworker Portal FAQ Header
 * @param {Object} payload - {title, highlightedText?}
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseworkerPortalFaqHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faq-header`, {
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
      throw new Error(data.message || "Failed to create caseworker portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Caseworker Portal FAQ Header
 * @param {string} id - FAQ Header ID
 * @param {Object} payload - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseworkerPortalFaqHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faq-header/${id}`, {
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
      throw new Error(data.message || "Failed to update caseworker portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Caseworker Portal FAQ Header
 * @param {string} id - FAQ Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseworkerPortalFaqHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faq-header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
