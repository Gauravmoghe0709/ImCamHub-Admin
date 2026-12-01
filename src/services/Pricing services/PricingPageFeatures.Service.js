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
 * Create Pricing Page Features Section
 * @param {Object} payload - { featureColumnTitle, standardPlanTitle, proPlanTitle, isActive }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPricingPageFeatures = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create pricing page features");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Pricing Page Features Section (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with features data
 */
export const getPricingPageFeatures = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      // 404 is acceptable - features don't exist yet
      if (response.status === 404) {
        return { success: false, data: null };
      }
      throw new Error(data.message || "Failed to fetch pricing page features");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Pricing Page Features table headings
 * @param {Object} payload - { featureColumnTitle, standardPlanTitle, proPlanTitle, isActive }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePricingPageFeatures = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update pricing page features");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Add a new feature to the features array
 * @param {Object} payload - { featureName, standardValue, standardIncluded, proValue, proIncluded, displayOrder }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with the new feature
 */
export const addFeature = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features/items`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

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
 * Update an individual feature
 * @param {string} featureId - MongoDB ID of the feature to update
 * @param {Object} payload - { featureName, standardValue, standardIncluded, proValue, proIncluded }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFeature = async (featureId, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features/items/${featureId}`, {
      method: "PATCH",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update feature");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete an individual feature
 * @param {string} featureId - MongoDB ID of the feature to delete
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFeature = async (featureId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features/items/${featureId}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete feature");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Reorder an individual feature
 * @param {string} featureId - MongoDB ID of the feature to reorder
 * @param {Object} payload - { displayOrder }
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const reorderFeature = async (featureId, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/features/items/${featureId}/reorder`, {
      method: "PATCH",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to reorder feature");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
