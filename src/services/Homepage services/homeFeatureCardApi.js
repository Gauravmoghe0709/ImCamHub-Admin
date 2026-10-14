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
 * Create a new Feature Card
 * @param {Object} data - Contains title, description, display_order, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFeatureCard = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/feature-cards`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create feature card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Feature Cards
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of feature cards
 */
export const getAllFeatureCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/feature-cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch feature cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Feature Card by ID
 * @param {string} id - Feature Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with feature card data
 */
export const getFeatureCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/feature-cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch feature card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Feature Card
 * @param {string} id - Feature Card ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFeatureCard = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/feature-cards/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update feature card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Feature Card
 * @param {string} id - Feature Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFeatureCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/feature-cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete feature card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
