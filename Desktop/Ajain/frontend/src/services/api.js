import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getDocuments = () => API.get("/documents");
export const createDocument = (data) => API.post("/documents", data);