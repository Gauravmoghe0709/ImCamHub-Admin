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
 * Create a new Problem Solution Section
 * @param {Object} data - Contains badgeText, title, highlightedTitle, description, isActive, displayOrder
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createProblemSolutionSection = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section`, {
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
      throw new Error(result.message || "Failed to create problem solution section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Problem Solution Sections
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of sections
 */
export const getAllProblemSolutionSections = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch problem solution sections");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Problem Solution Section by ID
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with section data
 */
export const getProblemSolutionSectionById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch problem solution section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Problem Solution Section
 * @param {string} id - Section ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateProblemSolutionSection = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section/${id}`, {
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
      throw new Error(result.message || "Failed to update problem solution section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Problem Solution Section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteProblemSolutionSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete problem solution section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Problem Solution Section status (active/inactive)
 * @param {string} id - Section ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleProblemSolutionSectionStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-section/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update problem solution section status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
