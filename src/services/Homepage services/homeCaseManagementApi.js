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
// Case Management Section APIs
// =========================================================

/**
 * Get Case Management Section
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCaseManagementSection = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch case management section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Case Management Section
 * @param {Object} data - Contains badgeText, title, highlightedTitle, description, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseManagementSection = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management`, {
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
      throw new Error(result.message || "Failed to create case management section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Case Management Section
 * @param {string} id - Section ID
 * @param {Object} data - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseManagementSection = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/${id}`, {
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
      throw new Error(result.message || "Failed to update case management section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Case Management Section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseManagementSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete case management section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// =========================================================
// Case Management Card APIs
// =========================================================

/**
 * Get all Case Management Cards
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllCaseManagementCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch case management cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Case Management Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCaseManagementCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch case management card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Case Management Card
 * @param {Object} data - Contains title, description, tags, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseManagementCard = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/cards`, {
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
      throw new Error(result.message || "Failed to create case management card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Case Management Card
 * @param {string} id - Card ID
 * @param {Object} data - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseManagementCard = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/cards/${id}`, {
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
      throw new Error(result.message || "Failed to update case management card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Case Management Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseManagementCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/case-management/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete case management card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
