import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-API-TOKEN":
      "664ccc1d7625089de72aa7caa7a37315bef7a3795cb5c14f1e64904c8b09f9b0c280b15343c09e8f",
  },
});
