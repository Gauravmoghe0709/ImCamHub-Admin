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
 * Get Client Portal FAQ Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with header data
 */
export const getClientPortalFaqHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faq-header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal FAQ Header
 * @param {Object} payload - Contains title and highlightedText
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalFaqHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faq-header`, {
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
      throw new Error(data.message || "Failed to create client portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Client Portal FAQ Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalFaqHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faq-header/${id}`, {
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
      throw new Error(data.message || "Failed to update client portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Client Portal FAQ Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalFaqHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faq-header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
