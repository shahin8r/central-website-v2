export class VitecError extends Error {
  constructor(
    public readonly status: number,
    public readonly operation: string,
  ) {
    super(`Vitec ${operation} failed (${status})`);
    this.name = "VitecError";
  }
}
export type ClientConfig = {
  username?: string;
  password?: string;
  authKey?: string;
  customerId: string;
  timeoutMs?: number;
};
export function authorization(config: ClientConfig) {
  if (config.username && config.password)
    return `Basic ${Buffer.from(`${config.username}:${config.password}`).toString("base64")}`;
  if (config.authKey) return `Basic ${config.authKey}`;
  throw new Error("Vitec credentials are missing");
}
export class VitecTransport {
  constructor(
    readonly config: ClientConfig,
    private readonly fetcher: typeof fetch = fetch,
    private readonly sleep = (ms: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, ms)),
  ) {}
  async request(
    path: string,
    options: {
      method?: "GET" | "POST";
      body?: unknown;
      read?: boolean;
      binary?: boolean;
    } = {},
  ) {
    const method = options.method ?? "GET";
    const read = options.read ?? method === "GET";
    const url = new URL(path, "https://connect.maklare.vitec.net/");
    if (url.origin !== "https://connect.maklare.vitec.net")
      throw new Error("Invalid Vitec origin");
    for (let attempt = 0; ; attempt++) {
      let response: Response;
      try {
        response = await this.fetcher(url, {
          method,
          headers: {
            Authorization: authorization(this.config),
            Accept: options.binary ? "*/*" : "application/json",
            ...(options.body ? { "Content-Type": "application/json" } : {}),
          },
          body: options.body ? JSON.stringify(options.body) : undefined,
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(this.config.timeoutMs ?? 12000),
        });
      } catch {
        if (read && attempt < 2) {
          await this.sleep(250 * 2 ** attempt);
          continue;
        }
        throw new VitecError(503, path.split("?")[0]);
      }
      if (!response.ok) {
        if (
          read &&
          attempt < 2 &&
          (response.status === 429 || response.status >= 500)
        ) {
          const retry = response.headers.get("retry-after");
          const delay = retry
            ? /^\d+$/.test(retry)
              ? Number(retry) * 1000
              : Date.parse(retry) - Date.now()
            : 250 * 2 ** attempt;
          if (delay > 5000)
            throw new VitecError(response.status, path.split("?")[0]);
          await this.sleep(Math.max(0, delay || 250));
          continue;
        }
        throw new VitecError(response.status, path.split("?")[0]);
      }
      return response;
    }
  }
  async json(
    path: string,
    options: Parameters<VitecTransport["request"]>[1] = {},
  ): Promise<unknown> {
    const response = await this.request(path, options);
    if (response.status === 204) return null;
    const body = await response.text();
    if (!body.trim()) return null;
    try {
      return JSON.parse(body);
    } catch {
      throw new VitecError(502, path.split("?")[0]);
    }
  }
}
