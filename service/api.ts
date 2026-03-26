const API_URL = "https://nestflix.onrender.com";

export async function apiFetch(endpoint: string, options?: RequestInit) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: options?.method || "GET",
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text(); // 🔥 CLAVE
    console.error("Error backend:", errorText);

    throw new Error(`Error en la solicitud: ${response.statusText}`);
  }

  return response.json();
}