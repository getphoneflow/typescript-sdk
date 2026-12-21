import { createClient } from "./client/client"
import { PhoneflowClient } from "./client/sdk.gen"

export interface PhoneflowOptions {
  apiKey?: string
  baseUrl?: string
}

export class PhoneflowError extends Error {
  override name = "PhoneflowError"

  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

export default class Phoneflow extends PhoneflowClient {
  constructor({
    apiKey = process.env.PHONEFLOW_API_KEY,
    baseUrl = "https://api.getphoneflow.com",
  }: PhoneflowOptions = {}) {
    if (!apiKey) {
      throw new Error(
        "Missing API key. Pass `apiKey` or set the PHONEFLOW_API_KEY environment variable."
      )
    }

    const client = createClient({ baseUrl, auth: apiKey, throwOnError: true })
    client.interceptors.error.use((body, response) =>
      response
        ? new PhoneflowError(
            response.status,
            (body as { error?: string }).error ?? response.statusText
          )
        : body
    )

    super({ client })
  }
}

export type * from "./client/types.gen"
