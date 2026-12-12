// templates/modules/http/src/processor.ts
// Configurable TLS-floor HTTP client — registered via registerEffect("http") in init.ts

export const TLS_VERSIONS = ["TLSv1", "TLSv1.1", "TLSv1.2", "TLSv1.3"] as const;
export type TlsVersion = (typeof TLS_VERSIONS)[number];

export interface HttpProcessorConfig {
  minTls?: TlsVersion;
}

export interface FetchOptions extends RequestInit {
  minTls?: TlsVersion;
  tls?: Bun.TLSOptions;
}

export function createHttpProcessor(config: HttpProcessorConfig = {}) {
  const defaultMinTls = config.minTls ?? "TLSv1.2";

  return {
    fetch: (url: string, opts: FetchOptions = {}) => {
      const { minTls, tls, ...rest } = opts;
      const minVersion = minTls ?? defaultMinTls;
      const init = {
        ...rest,
        tls: { ...tls, minVersion },
      } as BunFetchRequestInit;
      return fetch(url, init);
    },
  };
}
