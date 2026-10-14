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
 * Get all Pricing Cards (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with pricing cards array
 */
export const getPricingCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch pricing cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Pricing Card by ID
 * @param {string} id - Pricing Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with pricing card data
 */
export const getPricingCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch pricing card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Pricing Card
 * @param {Object} payload - Contains planName, price, billingPeriod, description, highlightedText, isPopular, popularText, categoryName, features, buttonText, buttonLink
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing`, {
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
      throw new Error(data.message || "Failed to create pricing card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Pricing Card
 * @param {string} id - Pricing Card ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing/${id}`, {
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
      throw new Error(data.message || "Failed to update pricing card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Pricing Card
 * @param {string} id - Pricing Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deletePricingCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete pricing card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Add a category to a pricing card
 * @param {string} cardId - Pricing Card ID
 * @param {Object} payload - Contains categoryName and features array
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const addCategory = async (cardId, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing/${cardId}/categories`, {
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
      throw new Error(data.message || "Failed to add category");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a category in a pricing card
 * @param {string} cardId - Pricing Card ID
 * @param {string} categoryId - Category ID
 * @param {Object} payload - Contains categoryName and/or features array
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCategory = async (cardId, categoryId, payload, token) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/pricing/${cardId}/categories/${categoryId}`,
      {
        method: "PUT",
        headers: {
          ...getAuthHeaders(token),
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update category");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a category from a pricing card
 * @param {string} cardId - Pricing Card ID
 * @param {string} categoryId - Category ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCategory = async (cardId, categoryId, token) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/pricing/${cardId}/categories/${categoryId}`,
      {
        method: "DELETE",
        headers: getAuthHeaders(token),
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete category");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Add a feature to a category
 * @param {string} cardId - Pricing Card ID
 * @param {string} categoryId - Category ID
 * @param {Object} payload - Contains feature string
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const addFeature = async (cardId, categoryId, payload, token) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/pricing/${cardId}/categories/${categoryId}/features`,
      {
        method: "POST",
        headers: {
          ...getAuthHeaders(token),
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to add feature");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Remove a feature from a category
 * @param {string} cardId - Pricing Card ID
 * @param {string} categoryId - Category ID
 * @param {number} featureIndex - Feature index in the array
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const removeFeature = async (cardId, categoryId, featureIndex, token) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/pricing/${cardId}/categories/${categoryId}/features/${featureIndex}`,
      {
        method: "DELETE",
        headers: getAuthHeaders(token),
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to remove feature");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
