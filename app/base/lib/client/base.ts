// app/base/lib/client/base.ts
"use server";

import { revalidatePath } from "next/cache";
import { ReadonlyURLSearchParams, redirect } from "next/navigation";
import {
    ActionReturn,
    Model,
    ServerError,
} from "../../models/base-definitions";
import { cookies } from "next/headers";
import { UUID } from "crypto";
import { fetchWithAuth, getSession } from "@/lib/actions";
import { signOut as nextAuthSignOut } from "next-auth/react";

export interface ErrorResponse {
    httpStatusCode: number;
    errores: Array<{
        codigo: string;
        mensaje: string;
        path: string;
    }>;
}

export interface ClientErrors {
    clientErrors: {
        [key: string]: string;
    };
}

export interface ServerErrors {
    serverError: {
        mensaje: string;
    };
}

export type ResponseResult = ClientErrors | ServerErrors | string;
interface FetchOptions extends Omit<RequestInit, "next"> {
    next?: {
        revalidate?: number | false;
        tags?: string[];
    };
}

const API_BASE = process.env.API_URL || "http://localhost:8080";

/**
 * Wrapper around fetchWithAuth that includes all the necessary setup
 * This should be used for all authenticated API calls
 */
export async function serverFetch(
    endpoint: string,
    options?: FetchOptions,
): Promise<Response> {
    const url = `${API_BASE}${endpoint}`;

    return fetchWithAuth(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
    });
}

function baseResponse<T extends Model>(response: Response): ActionReturn<T> {
    return {
        ok: response.ok,
        status: response.status,
        statusText: response.statusText,
    };
}

export async function getUrl(endpoint: string): Promise<string> {
    return `${API_BASE}${endpoint}`;
}

export async function eneFetch(
    endpoint: string,
    options?: RequestInit,
): Promise<ActionReturn<any>> {
    const response = await serverFetch(endpoint, options);
    return baseResponse<any>(response);
}

export async function get<T extends Model>(
    endpoint: string,
    params?:
        | URLSearchParams
        | ReadonlyURLSearchParams
        | Record<string, string | string[] | undefined>,
    options?: FetchOptions,
    id?: number | string,
    ...args: (number | string)[]
): Promise<ActionReturn<T>> {
    let urlParams: URLSearchParams | undefined;

    if (params) {
        if (params instanceof URLSearchParams) {
            urlParams = new URLSearchParams(params);
        } else {
            urlParams = new URLSearchParams();

            Object.entries(params).forEach(([key, value]) => {
                if (typeof value === "string") {
                    urlParams!.set(key, value);
                } else if (Array.isArray(value)) {
                    value.forEach((v) => urlParams!.append(key, v));
                }
            });
        }
    }
    let formated = endpoint;
    if (urlParams) {
      formated = `${formated}${formated.endsWith('?') ? '' : '?'}${urlParams.toString()}`
    }

    if (endpoint.includes(":id") && id === undefined) {
        throw new Error("Missing required parameter ':id' for endpoint.");
    }
    if (id) formated = endpoint.replace(":id", String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    const start = Date.now();
    const response = await serverFetch(formated, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        ...options,
    });

    console.debug(
        `[debug] get: fetched to ${formated} status ${response.status} , size: ${response.headers?.get("Content-Length") ? response.headers.get("Content-Length") + " bytes" : "NaN"} - On ${Date.now() - start} ms`,
    );

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get("Content-Type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: response.status,
            errores: [
                {
                    codigo: "NON_JSON_RESPONSE",
                    mensaje: "Expected JSON response but got non-JSON content.",
                },
            ],
        };

        return ret;
    }

    const json = await response.json();

    if (response.ok) {
        ret.data = json;
    } else {
        ret.error = json;
    }

    return ret;
}

export async function post<T extends Model>(
    endpoint: string,
    body: any,
    params?: URLSearchParams | ReadonlyURLSearchParams,
    options?: FetchOptions,
    id?: number | string,
    ...args: (number | string)[]
): Promise<ActionReturn<T>> {
    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (id) formated = endpoint.replace(":id", String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        ...options,
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get("Content-Type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [
                {
                    codigo: "ERROR_INTERNO",
                    mensaje: "Error interno desconocido.",
                },
            ],
        };
        return ret;
    }

    const json = await response.json();

    if (response.ok) {
        ret.data = json;
    } else {
        ret.error = json;
    }

    return ret;
}

export async function asyncpost<T extends Model>(
    endpoint: string,
    body: any,
    params?: URLSearchParams | ReadonlyURLSearchParams,
    options?: FetchOptions,
    id?: number | string,
    ...args: (number | string)[]
) {
    let formated = endpoint;

    if (id) formated = endpoint.replace(":id", String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}?${params.toString()}`;
    }

    // Fire and forget
    serverFetch(formated, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        ...options,
    }).catch((error) => {
        console.error("Error en petición POST:", error);
    });
}

export async function put<T extends Model>(
    endpoint: string,
    body: any,
    params?: URLSearchParams | ReadonlyURLSearchParams,
    options?: FetchOptions,
    id?: number | string,
    ...args: (number | string)[]
): Promise<ActionReturn<T>> {
    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (id) formated = endpoint.replace(":id", String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        ...options,
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get("Content-Type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [
                {
                    codigo: "ERROR_INTERNO",
                    mensaje: "Error interno desconocido.",
                },
            ],
        };
        return ret;
    }

    const json = await response.json();

    if (response.ok) {
        ret.data = json;
    } else {
        ret.error = json;
    }

    return ret;
}

export async function del<T extends Model>(
    endpoint: string,
    id?: number | string,
    body?: any,
    params?: URLSearchParams | ReadonlyURLSearchParams,
    options?: FetchOptions,
    ...args: (number | string)[]
): Promise<ActionReturn<T>> {
    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (endpoint.includes(":id") && id === undefined) {
        throw new Error("Missing required parameter ':id' for endpoint.");
    }
    if (id) formated = endpoint.replace(":id", String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${formated.includes("?") ? "&" : "?"}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        ...options,
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get("Content-Type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [
                {
                    codigo: "ERROR_INTERNO",
                    mensaje: "Error interno desconocido.",
                },
            ],
        };
        return ret;
    }

    const json = await response.json();

    if (response.ok) {
        ret.data = json;
    } else {
        ret.error = json;
    }

    return ret;
}

export async function postFile(url: string, formData: FormData) {
    const response = await serverFetch(url, {
        method: "POST",
        body: formData,
    });

    // Remove Content-Type header to let browser set it with boundary
    const headers = new Headers(response.headers);
    headers.delete("Content-Type");

    const data = await response.json();
    return { ok: response.ok, data };
}

export async function revalidate(path: string) {
    revalidatePath(path);
}

function handleValidationErrors(errorResponse: ErrorResponse): ClientErrors {
    const clientErrors: ClientErrors = { clientErrors: {} };

    errorResponse.errores.forEach((error) => {
        const { path, mensaje } = error;
        clientErrors.clientErrors[path] = mensaje;
    });

    return clientErrors;
}

function handleNotFoundErrors(errorResponse: ErrorResponse): ServerErrors {
    return {
        serverError: {
            mensaje:
                errorResponse.errores.length > 0
                    ? errorResponse.errores[0].mensaje
                    : "Recurso no encontrado",
        },
    };
}

function handleInternalServerErrors(
    errorResponse: ErrorResponse,
): ServerErrors {
    return {
        serverError: {
            mensaje:
                errorResponse.errores.length > 0
                    ? errorResponse.errores[0].mensaje
                    : "Error interno del servidor",
        },
    };
}

function handleErrorResponse(errorResponse: ErrorResponse): ResponseResult {
    const { httpStatusCode } = errorResponse;
    if (httpStatusCode === 400) {
        return handleValidationErrors(errorResponse);
    } else if (httpStatusCode === 404) {
        return handleNotFoundErrors(errorResponse);
    } else if (httpStatusCode === 500) {
        return handleInternalServerErrors(errorResponse);
    } else {
        return "Error desconocido";
    }
}

export async function fetchWorkplaces(): Promise<any> {
    const res = await serverFetch("/workplace/", {
        next: { revalidate: 0 },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch workplace");
    }

    const data = await res.json();

    const userOrg = data.userRolLocation[0].organizationDto;
    const userLoc = data.userRolLocation[0].locationDto;
    const userId = data.userRolLocation[0].userId;

    return { data, userOrg, userLoc, userId };
}

interface UuidRequest {
    uuid: UUID;
}

export async function fetchSubmitWorkplace(uuid: UUID) {
    const cookieStore = await cookies();
    cookieStore.set("workplace", uuid);

    const request: UuidRequest = {
        uuid,
    };

    const response = await serverFetch("/workplace/", {
        method: "POST",
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
    }
}

export async function signOut() {
    await serverFetch("/logout", {
        method: "POST",
    });

    const cookieStore = await cookies();
    cookieStore.delete("workplace");
    cookieStore.delete("username");
    cookieStore.delete("process");

    // Use NextAuth signOut for proper session cleanup
    await nextAuthSignOut({ redirect: true, callbackUrl: "/login" });
}

export async function fetchWorkplaceInfo(): Promise<any> {
    const cookieStore = await cookies();
    const uuidCookie = cookieStore.get("workplace");
    let errors = 0;

    if (uuidCookie !== undefined) {
        const res = await serverFetch("/workplace/info", {});

        if (!res.ok) {
            throw new Error("Failed to fetch workplace");
        }

        const data = await res.json();
        return data;
    } else {
        if (errors < 3) {
            console.log("Errors:", errors);
            errors++;
            redirect("/home");
        } else {
            throw new Error("No se pudo cargar el workplace");
        }
    }
}
