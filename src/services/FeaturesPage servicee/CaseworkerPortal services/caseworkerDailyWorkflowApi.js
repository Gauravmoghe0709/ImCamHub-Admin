const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};
export const getAllCaseworkerDailyWorkflows = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/day-in-the-life`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker daily workflows");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const createCaseworkerDailyWorkflow = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/day-in-the-life`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create caseworker daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const updateCaseworkerDailyWorkflow = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/day-in-the-life/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update caseworker daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const deleteCaseworkerDailyWorkflow = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/day-in-the-life/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker daily workflow");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const toggleCaseworkerDailyWorkflowStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/day-in-the-life/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle caseworker daily workflow status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
