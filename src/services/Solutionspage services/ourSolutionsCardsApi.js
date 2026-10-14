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
 * Get all Our Solutions Cards (admin view - includes inactive cards)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with cards array
 */
export const getAllOurSolutionsCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch our solutions cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Our Solutions Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with card data
 */
export const getOurSolutionsCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch our solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Our Solutions Card
 * @param {Object} payload - Contains title, description, display_order, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createOurSolutionsCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards`, {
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
      throw new Error(data.message || "Failed to create our solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an Our Solutions Card
 * @param {string} id - Card ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateOurSolutionsCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards/${id}`, {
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
      throw new Error(data.message || "Failed to update our solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete an Our Solutions Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteOurSolutionsCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete our solutions card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Our Solutions Card status
 * @param {string} id - Card ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleOurSolutionsCardStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-cards/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle our solutions card status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
