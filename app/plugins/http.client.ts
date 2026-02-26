/**
 * Sets BaseService to use fetch instead of Axios.
 * Uses runtimeConfig.public.apiBase as the API base URL.
 */
import BaseService, { createFetchClient } from "@/utils/core/BaseService";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase as string;
  BaseService.$http = createFetchClient(apiBase || "");
});
