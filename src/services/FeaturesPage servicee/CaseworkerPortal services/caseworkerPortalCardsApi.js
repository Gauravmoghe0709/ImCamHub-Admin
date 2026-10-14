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
 * Get all Caseworker Portal Cards (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllCaseworkerPortalCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Caseworker Portal Cards (Public)
 * @returns {Promise<Object>} Response from backend
 */
export const getPublicCaseworkerPortalCards = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/caseworker-portal/cards`, {
      method: "GET",
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Caseworker Portal Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCaseworkerPortalCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Caseworker Portal Card
 * @param {Object} payload - {title, description, displayOrder, isActive}
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseworkerPortalCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/cards`, {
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
      throw new Error(data.message || "Failed to create caseworker portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Caseworker Portal Card
 * @param {string} id - Card ID
 * @param {Object} payload - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseworkerPortalCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/cards/${id}`, {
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
      throw new Error(data.message || "Failed to update caseworker portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Caseworker Portal Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseworkerPortalCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker portal card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
