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
 * Get all Client Portal Daily Workflow records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of records
 */
export const getAllClientPortalDailyWorkflow = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal Daily Workflow record by ID
 * @param {string} id - Record ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with record data
 */
export const getClientPortalDailyWorkflowById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal Daily Workflow record with section image upload
 * @param {FormData} formData - Contains all fields including section_image file and features JSON
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalDailyWorkflow = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create client portal daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Client Portal Daily Workflow record with optional image upload
 * @param {string} id - Record ID
 * @param {FormData} formData - Contains fields to update, optionally includes section_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalDailyWorkflow = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update client portal daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal Daily Workflow record
 * @param {string} id - Record ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalDailyWorkflow = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (is_active) of a Client Portal Daily Workflow record
 * @param {string} id - Record ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleClientPortalDailyWorkflowStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/day-in-the-life/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle client portal daily workflow status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
