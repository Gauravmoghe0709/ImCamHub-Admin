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
 * Create a new Problem Solution Comparison
 * @param {Object} data - Contains problem, solution, isActive, displayOrder
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createProblemSolutionComparison = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison`, {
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
      throw new Error(result.message || "Failed to create problem solution comparison");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Problem Solution Comparisons
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of comparisons
 */
export const getAllProblemSolutionComparisons = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch problem solution comparisons");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Problem Solution Comparison by ID
 * @param {string} id - Comparison ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with comparison data
 */
export const getProblemSolutionComparisonById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch problem solution comparison");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Problem Solution Comparison
 * @param {string} id - Comparison ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateProblemSolutionComparison = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison/${id}`, {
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
      throw new Error(result.message || "Failed to update problem solution comparison");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Problem Solution Comparison
 * @param {string} id - Comparison ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteProblemSolutionComparison = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete problem solution comparison");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Problem Solution Comparison status (active/inactive)
 * @param {string} id - Comparison ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleProblemSolutionComparisonStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/problem-solution-comparison/${id}/status`, {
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
      throw new Error(data.message || "Failed to update problem solution comparison status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
