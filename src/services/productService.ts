import type { ApiProduct, ProductsApiResponse } from "../types";

const API_URL = import.meta.env.VITE_API_URL;
const REQUEST_TIMEOUT = 10000;

// Reusable function for handling API requests
async function fetchData<T>(url: string): Promise<T> {
  const controller = new AbortController();

  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      credentials: "omit",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    try {
      return (await response.json()) as T;
    } catch (error) {
      throw new Error("The server returned invalid JSON data.", {
        cause: error,
      });
    }
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new Error("Request timed out. Please try again.", {
          cause: error,
        });
      }

      if (
        error.message.startsWith("API Error:") ||
        error.message.includes("invalid JSON")
      ) {
        throw error;
      }

      if (error instanceof TypeError) {
        throw new Error(
          "Network error. Please check your internet connection.",
          { cause: error },
        );
      }
    }

    throw new Error("An unexpected error occurred.", { cause: error });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

// Fetch all products
export async function getProducts(): Promise<ApiProduct[]> {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  const data = await fetchData<ProductsApiResponse>(
    `${API_URL}/products?limit=0`,
  );

  if (
    !data ||
    !Array.isArray(data.products) ||
    !data.products.every(
      (product) =>
        product &&
        typeof product.id === "number" &&
        Number.isInteger(product.id) &&
        product.id > 0,
    )
  ) {
    throw new Error("Invalid products data received from the server.");
  }

  return data.products;
}

// Fetch one specific product by ID
export async function getProductById(id: number): Promise<ApiProduct> {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID.");
  }

  const product = await fetchData<ApiProduct>(`${API_URL}/products/${id}`);

  if (!product || typeof product.id !== "number" || product.id !== id) {
    throw new Error("Invalid product details received from the server.");
  }

  return product;
}
