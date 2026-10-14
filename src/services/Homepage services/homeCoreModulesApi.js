const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// =========================================================
// Core Modules Section APIs
// =========================================================

/**
 * Get Core Modules Section
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCoreModulesSection = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch core modules section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Core Modules Section
 * @param {Object} data - Contains badgeText, title, highlightedTitle, description, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCoreModulesSection = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules`, {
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
      throw new Error(result.message || "Failed to create core modules section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Core Modules Section
 * @param {string} id - Section ID
 * @param {Object} data - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCoreModulesSection = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/${id}`, {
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
      throw new Error(result.message || "Failed to update core modules section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Core Modules Section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCoreModulesSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete core modules section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// =========================================================
// Core Module Card APIs
// =========================================================

/**
 * Get all Core Module Cards
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllCoreModuleCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch core module cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Core Module Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCoreModuleCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch core module card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Core Module Card
 * @param {Object} data - Contains title, description, linkText, linkUrl, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCoreModuleCard = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/cards`, {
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
      throw new Error(result.message || "Failed to create core module card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Core Module Card
 * @param {string} id - Card ID
 * @param {Object} data - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCoreModuleCard = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/cards/${id}`, {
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
      throw new Error(result.message || "Failed to update core module card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Core Module Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCoreModuleCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/core-modules/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete core module card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
