export class HttpClient {
  private baseUrl: string = 'http://localhost:3001';

  constructor(baseUrl?: string | undefined) {
    this.baseUrl = baseUrl || this.baseUrl;
  }

  protected async request<T>(
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null }> {
    const url = `${this.baseUrl}`;
    console.log(options)

    try {
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return {
          data: null,
          error: `HTTP error! status: ${response.status}`,
        };
      }
      
      const contentType = response.headers.get('Content-Type') || '';
      const isJson = contentType.includes('application/json');

      const data: T = isJson ? await response.json() : await response.blob() as unknown as T;
      return { data, error: null };
    } catch (error: any) {
      console.error("Request failed:", error);

      if (error.name === "TimeoutError") {
        return { data: null, error: "Request timed out - no response within 10 seconds." };
      } else {
        return { data: null, error: error.message || "Request failed due to an unknown error" };
      }
    }
  }
  
  async get<T>( options: RequestInit = {}): Promise<{ data: T | null; error: string | null }> {
    return this.request<T>({ method: "GET", ...options });
  }
  
  async post<T>(
    body: any,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null }> {
    return this.request<T>({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      ...options,
    });
  }

  async put<T>(
    body: any,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null }> {
    return this.request<T>({
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      ...options,
    });
  }

  async patch<T>(
    body: any,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null }> {
    return this.request<T>({
        method: "PATCH",
        headers: {
        "Content-Type": "application/json",
        ...options.headers,
        },
        body: JSON.stringify(body),
        ...options,
    });
    }


  async delete<T>( options: RequestInit = {}): Promise<{ data: T | null; error: string | null }> {
    return this.request<T>({ method: "DELETE", ...options });
  }

    async upload<T>(formData: FormData, options: RequestInit = {}) {
    return this.request<T>({
      method: 'POST',
      body: formData,
      ...options,
    });
  }

}

export const DefaultHttpClientObj = new HttpClient()