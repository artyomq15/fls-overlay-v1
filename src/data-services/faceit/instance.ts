import axios, { AxiosError } from "axios";

function errorInterceptor(error: AxiosError) {
  //   const url = new URL(error.config?.url || "", error.config?.baseURL);

  //   eventService.track("FaceitApiDataService_error", {
  //     url: url.origin + url.pathname,
  //     params: JSON.stringify(error.config?.params),
  //     code: error.code,
  //     status: error.status,
  //     message: error.message,
  //   });

  return Promise.reject(error);
}

export const faceitInstance = axios.create({
  baseURL: "https://flsbackend-production.up.railway.app/api",
  // baseURL: "https://fls-backend.onrender.com/api",
  // baseURL: "http://localhost:4000/api",
});

faceitInstance.interceptors.response.use(
  (response) => response,
  errorInterceptor
);
