export function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export async function copyText(text) {
  await navigator.clipboard.writeText(text);
}

export function getErrorMessage(error) {
  return (
    error?.response?.data?.detail ||
    "Could not reach the server. Please make sure your backend is running."
  );
}
