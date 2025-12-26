// Generic HTTP client for API communication
// All API calls should use this layer to communicate with the Java backend

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || ""

interface RequestOptions {
  headers?: HeadersInit
  body?: any
}

async function request<T>(url: string, method: string, options?: RequestOptions): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    // TODO: Add authentication token here when auth is implemented
    // 'Authorization': `Bearer ${token}`,
    ...options?.headers,
  }

  const config: RequestInit = {
    method,
    headers,
  }

  if (options?.body && (method === "POST" || method === "PUT")) {
    config.body = JSON.stringify(options.body)
  }

  try {
    const response = await fetch(`${BASE_URL}${url}`, config)

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error in ${method} ${url}:`, error)
    throw error
  }
}

export async function get<T>(url: string): Promise<T> {
  return request<T>(url, "GET")
}

export async function post<T>(url: string, body?: any): Promise<T> {
  return request<T>(url, "POST", { body })
}

export async function put<T>(url: string, body?: any): Promise<T> {
  return request<T>(url, "PUT", { body })
}

export async function del<T>(url: string): Promise<T> {
  return request<T>(url, "DELETE")
}
