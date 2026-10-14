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
 * Get all Client Portal Cards (admin view - includes inactive cards)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with cards array
 */
export const getAllClientPortalCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with card data
 */
export const getClientPortalCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal Card
 * @param {Object} payload - Contains title, description, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cards`, {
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
      throw new Error(data.message || "Failed to create client portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Client Portal Card
 * @param {string} id - Card ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cards/${id}`, {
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
      throw new Error(data.message || "Failed to update client portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
