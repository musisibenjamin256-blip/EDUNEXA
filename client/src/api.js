
const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export function getToken() {
  return localStorage.getItem("chss_token");
}

export function getInstitutionHeaders() {
  const institutionId = localStorage.getItem("edunexa_institution_id");
  const campusId = localStorage.getItem("edunexa_campus_id");

  return {
    ...(institutionId ? { "X-Institution-Id": institutionId } : {}),
    ...(campusId ? { "X-Campus-Id": campusId } : {})
  };
}

export async function api(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(getToken()
        ? { Authorization: `Bearer ${getToken()}` }
        : {}),
      ...getInstitutionHeaders(),
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message ? `${data.message} ${data.errors ? JSON.stringify(data.errors) : ""}` : "Request failed");
  }

  return data;
}