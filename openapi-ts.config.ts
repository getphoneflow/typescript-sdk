import { defineConfig } from "@hey-api/openapi-ts"

export default defineConfig({
  input: "https://api.getphoneflow.com/v1/openapi.json",
  output: "src/client",
  plugins: [
    { name: "@hey-api/client-fetch", throwOnError: true },
    {
      name: "@hey-api/sdk",
      operations: { strategy: "single", containerName: "PhoneflowClient" },
      paramsStructure: "flat",
      responseStyle: "data",
    },
  ],
})
