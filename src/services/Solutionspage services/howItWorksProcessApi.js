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
 * Get all How It Works Processes (admin view - includes inactive processes)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with processes array
 */
export const getHowItWorksProcesses = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/process`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch how it works processes");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single How It Works Process by ID
 * @param {string} id - Process ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with process data
 */
export const getHowItWorksProcessById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/process/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch how it works process");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new How It Works Process
 * @param {Object} payload - Contains title, description, step_number, display_order, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createHowItWorksProcess = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/process`, {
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
      throw new Error(data.message || "Failed to create how it works process");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a How It Works Process
 * @param {string} id - Process ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateHowItWorksProcess = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/process/${id}`, {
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
      throw new Error(data.message || "Failed to update how it works process");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a How It Works Process
 * @param {string} id - Process ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteHowItWorksProcess = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/process/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete how it works process");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
