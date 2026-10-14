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
 * Get all Footer Contacts (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with contacts array
 */
export const getFooterContact = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/contact`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch footer contacts");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Footer Contact
 * @param {Object} payload - Contains sectionTitle, email, phone, website, address, socialLinks, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFooterContact = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/contact`, {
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
      throw new Error(data.message || "Failed to create footer contact");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Footer Contact
 * @param {string} id - Contact ID
 * @param {Object} payload - Contains sectionTitle, email, phone, website, address, socialLinks, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFooterContact = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/contact/${id}`, {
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
      throw new Error(data.message || "Failed to update footer contact");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Footer Contact
 * @param {string} id - Contact ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFooterContact = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/contact/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete footer contact");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
