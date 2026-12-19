
let BASE_URL;

if (window.location.hostname === "localhost") {
  BASE_URL = "http://localhost:7070/api";
} else {
  BASE_URL = "https://exam.datudvikling.dk/api";
}


const TOKEN_KEY = "jwtToken";

function saveJwtToken(jwt) {
  if (typeof window !== "undefined" && jwt) {
    localStorage.setItem(TOKEN_KEY, jwt);
  }
}

function readJwtToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn() {
  const token = readJwtToken();
  if (token == null) {
    return false;
  }

  const payload = decodeJwtPayload(token);
  const now = Date.now() / 1000;

  if (payload.exp < now) {
    logout();
    return false;
  }

  return true;
}

function decodeJwtPayload(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid JWT format");
  }
  const payload = parts[1];
  const jsonPayload = atob(payload);
  return JSON.parse(jsonPayload);
}

export function unpackToken() {
  const token = readJwtToken();
  if (!token) {
    throw new Error("No JWT token available to unpack.");
  }
  const payload = decodeJwtPayload(token);
  const { sub = null, roles = "" } = payload;
  return {
    username: sub,
    roles: Array.isArray(roles) ? roles : roles.split(",").map((r) => r.trim()),
  };
}

export async function login(credentials) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.msg ?? `Login failed: ${response.status}`);
  }

  const jwt = data?.token ?? data?.jwt ?? data?.accessToken;
  if (!jwt) {
    throw new Error("Login response did not contain a JWT token");
  }

  saveJwtToken(jwt);
  return data;
}

export async function fetchFromServer(url, options = {}) {
  const {
    includeAuth: includeAuthOption,
    jwt: providedJwt,
    method: optionMethod,
    headers: optionHeaders,
    body: optionBody,
    ...restOptions
  } = options;

  const method = (optionMethod ?? "GET").toUpperCase();
  const headers = { ...(optionHeaders ?? {}) };
  const shouldIncludeAuth = includeAuthOption ?? true;

  if (shouldIncludeAuth) {
    const token = providedJwt ?? readJwtToken();
    if (!token) {
      throw new Error("No JWT token available. Login first or provide a token.");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  let body = optionBody;
  const hasBody =
    body !== undefined && body !== null && method !== "GET" && method !== "HEAD";

  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  if (hasBody && !isFormData && typeof body !== "string") {
    headers["Content-Type"] = headers["Content-Type"] ?? "application/json";
    body = JSON.stringify(body);
  }

  const requestOptions = {
    ...restOptions,
    method,
    headers,
  };

  if (hasBody) {
    requestOptions.body = body;
  }

  const finalUrl = /^https?:\/\//.test(url)
    ? url
    : `${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;

  const response = await fetch(finalUrl, requestOptions);

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Request failed (${method} ${finalUrl}): ${response.status} ${errorText}`.trim()
    );
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}
export async function register(credentials) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.msg ?? `Registrering fejlede: ${response.status}`);
  }

  return data;
}