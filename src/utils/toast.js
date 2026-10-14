/**
 * Simple toast notification utility
 * Creates a temporary notification message
 */

let currentToastId = 0;

const createToastElement = (message, type = "success") => {
  const toastId = ++currentToastId;
  const toastContainer = document.getElementById("toast-container") || createToastContainer();

  const toastElement = document.createElement("div");
  toastElement.id = `toast-${toastId}`;

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  }[type] || "bg-slate-500";

  toastElement.className = `
    ${bgColor} text-white px-4 py-3 rounded-lg shadow-lg
    animate-slideIn fixed bottom-4 right-4 max-w-sm
    flex items-center gap-2
  `;

  toastElement.innerHTML = `
    <span>${escapeHtml(message)}</span>
  `;

  toastContainer.appendChild(toastElement);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toastElement.style.opacity = "0";
    toastElement.style.transform = "translateY(10px)";
    toastElement.style.transition = "all 0.3s ease-out";
    setTimeout(() => {
      toastElement.remove();
      if (toastContainer.children.length === 0) {
        toastContainer.remove();
        document.getElementById("toast-container")?.remove();
      }
    }, 300);
  }, 3000);
};

const createToastContainer = () => {
  const container = document.createElement("div");
  container.id = "toast-container";
  container.className = "fixed bottom-4 right-4 z-50 space-y-2";
  document.body.appendChild(container);
  return container;
};

const escapeHtml = (text) => {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

export const toast = {
  success: (message) => createToastElement(message, "success"),
  error: (message) => createToastElement(message, "error"),
  info: (message) => createToastElement(message, "info"),
};
