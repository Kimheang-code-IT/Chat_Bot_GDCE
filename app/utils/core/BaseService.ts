import type { IParseOptions } from "qs";
import { isObject } from "lodash";
import qs from "qs";
import Validator from "./Validator";
import { hasFiles, objectToFormData } from "@/utils";
import {
  createFetchClient,
  type HttpMethod,
  type FetchRequestConfig,
  type FetchResponse,
  type ApiFetchError,
} from "@/utils/http/fetchClient";

const validator = Validator;
const UNPROCESSABLE_ENTITY = 422;

export type HttpClient = (
  config: FetchRequestConfig,
) => Promise<FetchResponse<unknown>>;

export default class BaseService {
  public errors = Validator;
  public prefixEndpoint: string = "";
  static $http: HttpClient;
  static $errorProperty = "errors";
  static $resetParameter = false;
  static $parsedQs: IParseOptions = {
    comma: true,
    allowDots: true,
    ignoreQueryPrefix: true,
  };

  constructor(
    readonly endpoint: string,
    public parameters: Record<string, unknown> = {},
  ) {}

  get $http() {
    return BaseService.$http;
  }

  get $errorProperty() {
    return BaseService.$errorProperty;
  }

  get $resetParameter() {
    return BaseService.$resetParameter;
  }

  get $parsedQs() {
    return BaseService.$parsedQs;
  }

  get $prefixEndpoint() {
    return this.prefixEndpoint;
  }

  get $endFullEndpoint() {
    if (this.$prefixEndpoint) {
      return this.$prefixEndpoint + "/" + this.endpoint;
    }
    return this.endpoint;
  }

  all<T = unknown>() {
    return this.submit<T>("get");
  }

  find<T = unknown>(id: number | string) {
    return this.submit<T>("get", id);
  }

  findByUuid<T = unknown>(uuid: number | string) {
    return this.submit<T>("get", `/findByUuid/${uuid}`);
  }

  findOne<T = unknown>(payload: unknown, config?: Partial<FetchRequestConfig>) {
    return this.submit<T>("post", "/findOne", payload, config);
  }

  getHistoryById<T = unknown>(id: number | string) {
    return this.submit<T>("get", `/${id}/history`);
  }

  exportCsv<T = unknown>(
    payload: unknown,
    config?: Partial<FetchRequestConfig>,
  ) {
    return this.submit<T>("post", "/exportCsv", payload, config);
  }

  exportPdf<T = unknown>(
    payload: unknown,
    config?: Partial<FetchRequestConfig>,
  ) {
    return this.submit<T>("post", "/exportPdf", payload, config);
  }

  post<T = unknown>(payload: unknown, config?: Partial<FetchRequestConfig>) {
    return this.submit<T>("post", "", payload, config);
  }

  store<T = unknown>(payload: unknown, config?: Partial<FetchRequestConfig>) {
    return this.post<T>(payload, config);
  }

  put<T = unknown>(
    id: unknown,
    payload?: unknown,
    config?: Partial<FetchRequestConfig>,
  ) {
    const parameter = id && !isObject(id) ? `/${id}` : "";
    const body = isObject(id) ? id : payload;
    const requestType: HttpMethod = hasFiles(body) ? "post" : "put";
    if (hasFiles(body) && body && typeof body === "object")
      Object.assign(body, { _method: "put" });
    return this.submit<T>(requestType, parameter, body, config);
  }

  patch<T = unknown>(
    id: unknown,
    payload?: unknown,
    config?: Partial<FetchRequestConfig>,
  ) {
    const parameter = id && !isObject(id) ? `/${id}` : "";
    const body = isObject(id) ? id : payload;
    return this.submit<T>("patch", parameter, body, config);
  }

  update<T = unknown>(id: string | number, payload: unknown) {
    return this.patch<T>(id, payload);
  }

  delete<T = unknown>(id: string | number) {
    return this.submit<T>("delete", `/${id}`);
  }

  softDelete<T = unknown>(id: string | number) {
    return this.submit<T>("delete", `/${id}/soft`);
  }

  hardDelete<T = unknown>(id: string | number) {
    return this.submit<T>("delete", `/${id}/hard`);
  }

  remove<T = unknown>(id: string | number) {
    return this.delete<T>(id);
  }

  $submit<T = unknown, F = unknown>(
    method: HttpMethod,
    param?: string | number,
    form?: F,
    config?: Partial<FetchRequestConfig>,
  ) {
    this.beforeSubmit();
    return new Promise<FetchResponse<T>>((resolve, reject) => {
      const formData =
        form !== undefined && hasFiles(form)
          ? objectToFormData(form as Record<string, unknown>)
          : form;
      const endpointPath = param
        ? `/${this.$endFullEndpoint}/${param}`
        : `/${this.$endFullEndpoint}`;
      const endpoint = endpointPath.replace(/\/\//g, "/");
      const url = this.__getParameterString(endpoint);
      const requestConfig: FetchRequestConfig = {
        url,
        method,
        data: formData,
        ...config,
      };
      this.$http(requestConfig)
        .then((response) => {
          this.onSuccess();
          resolve(response as FetchResponse<T>);
        })
        .catch((error: ApiFetchError) => {
          this.errors.processing = false;
          validator.processing = false;
          const response = error.response;
          if (response && response.status === UNPROCESSABLE_ENTITY) {
            const errorData = response.data as Record<string, unknown>;
            const errProp = (errorData[this.$errorProperty] ??
              errorData) as Record<string, string[]>;
            this.onFail(errProp);
          }
          reject(error);
        });
      if (this.$resetParameter) this.removeParameters();
    });
  }

  submit<T = unknown, F = unknown>(
    method: HttpMethod,
    url?: string | number,
    form?: F,
    config?: Partial<FetchRequestConfig>,
  ) {
    return new Promise<T>((resolve, reject) => {
      this.$submit<T>(method, url, form, config)
        .then((res) => resolve(res.data as T))
        .catch((err) => reject(err));
    });
  }

  private __getParameterString(url: string) {
    const query = qs.stringify(this.parameters as Record<string, string>, {
      encode: false,
      skipNulls: true,
      addQueryPrefix: true,
    });
    return `${url}${query}`;
  }

  setParameters(parameters: Record<string, unknown>) {
    Object.keys(parameters).forEach((key) => {
      this.parameters[key] = parameters[key];
    });
    return this;
  }

  setParameter(parameter: string, value?: unknown) {
    if (value === undefined || value === null) {
      const options: IParseOptions = Object.assign({}, this.$parsedQs, {
        comma: true,
        allowDots: true,
        ignoreQueryPrefix: true,
      });
      const params = qs.parse(parameter, options) as Record<string, unknown>;
      return this.setParameters(params);
    }
    this.parameters[parameter] = value;
    return this;
  }

  removeParameters(parameters: string[] = []) {
    if (!parameters || !parameters.length) {
      this.parameters = {};
    } else if (Array.isArray(parameters)) {
      for (const parameter of parameters) delete this.parameters[parameter];
    }
    return this;
  }

  removeParameter(parameter: string) {
    delete this.parameters[parameter];
    return this;
  }

  onFail(errors: Record<string, string[]>) {
    this.errors.fill(errors);
    validator.fill(errors);
  }

  beforeSubmit() {
    if (!this.$http) {
      const httpError =
        "No http library provided. Set BaseService.$http (e.g. createFetchClient(baseURL)).";
      console.error(httpError);
      throw new Error(httpError);
    }
    this.errors.flush();
    this.errors.processing = true;
    this.errors.successful = false;
    validator.flush();
    validator.processing = true;
    validator.successful = false;
  }

  onSuccess() {
    this.errors.processing = false;
    this.errors.successful = true;
    validator.processing = false;
    validator.successful = true;
  }
}

/**
 * Optional: set a default fetch client so BaseService works out of the box.
 * Call from a plugin or app setup, e.g.:
 *   BaseService.$http = createFetchClient(useRuntimeConfig().public.apiBase || '')
 */
export { createFetchClient };
