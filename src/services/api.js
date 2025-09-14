import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendMessageToBot = async (message) => {
  try {
    const response = await API.post("/chat", { message });
    return response.data;
  } catch (error) {
    return { reply: "⚠️ Unable to connect to server." };
  }
};
