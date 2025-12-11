import axios from "axios";

const disneyService = {
  endpoint: "https://api.disneyapi.dev/character",
};

const onGlobalSuccess = (response) => response.data;
const onGlobalError = (error) => {
  console.error("Disney API Error", error);
  return Promise.reject(error);
};

// Get All

disneyService.getAll = (pageIndex, pageSize) => {
  const config = {
    method: "GET",
    url: disneyService.endpoint + `?page=${pageIndex}&pageSize=${pageSize}`,
    headers: { "Content-Type": "application/json" },
  };

  return axios(config).then(onGlobalSuccess).catch(onGlobalError);
};

disneyService.search = (pageIndex, pageSize, query) => {
  const config = {
    method: "GET",
    url:
      disneyService.endpoint +
      `?page=${pageIndex}&pageSize=${pageSize}&name=${query}`,
    headers: { "Content-Type": "application/json" },
  };

  return axios(config).then(onGlobalSuccess).catch(onGlobalError);
};

disneyService.getById = (id) => {
  const config = {
    method: "GET",
    url: `${disneyService.endpoint}/${id}`,
    headers: { "Content-Type": "application/json" },
  };
  return axios(config).then(onGlobalSuccess).catch(onGlobalError);
};

export default disneyService;
