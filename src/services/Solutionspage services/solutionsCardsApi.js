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
 * Get all Solutions Cards (admin view - includes inactive cards)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with cards array
 */
export const getAdminSolutionsCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch solutions cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Solutions Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with card data
 */
export const getSolutionsCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Solutions Card
 * @param {FormData} payload - Contains title, description, image file, display_order, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSolutionsCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Solutions Card
 * @param {string} id - Card ID
 * @param {FormData} payload - Contains fields to update (including image file if changed)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSolutionsCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Solutions Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSolutionsCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Solutions Card status
 * @param {string} id - Card ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSolutionsCardStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/cards/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ is_active: isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to toggle solutions card status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
