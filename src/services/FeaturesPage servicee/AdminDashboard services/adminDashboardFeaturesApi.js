const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// ===========================================================================
// ADMIN DASHBOARD FEATURES HEADER — Service Methods
// ===========================================================================

/**
 * Get Admin Dashboard Features Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAdminDashboardFeaturesHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch features header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Admin Dashboard Features Header
 * @param {Object} payload - Contains heading, description, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createAdminDashboardFeaturesHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/header`, {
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
      throw new Error(data.message || "Failed to create features header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Admin Dashboard Features Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateAdminDashboardFeaturesHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/header/${id}`, {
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
      throw new Error(data.message || "Failed to update features header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Admin Dashboard Features Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteAdminDashboardFeaturesHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete features header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// ===========================================================================
// ADMIN DASHBOARD FEATURE CARDS — Service Methods
// ===========================================================================

/**
 * Get all Admin Dashboard Feature Cards
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllAdminDashboardFeatureCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/cards`, {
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
 * Get Admin Dashboard Feature Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAdminDashboardFeatureCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/cards/${id}`, {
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
 * Create Admin Dashboard Feature Card
 * @param {Object} payload - Contains title, description, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createAdminDashboardFeatureCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/cards`, {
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
      throw new Error(data.message || "Failed to create feature card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Admin Dashboard Feature Card
 * @param {string} id - Card ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateAdminDashboardFeatureCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/cards/${id}`, {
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
      throw new Error(data.message || "Failed to update feature card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Admin Dashboard Feature Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteAdminDashboardFeatureCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/features/cards/${id}`, {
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
