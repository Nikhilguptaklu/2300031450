require("dotenv").config();
const axios = require("axios");

async function Log(stack, level, packageName, message) {
  const token = process.env.ACCESS_TOKEN;
  if (!token) {
    const error = new Error("ACCESS_TOKEN is not defined in environment variables.");
    console.error(error.message);
    throw error;
  }

  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Log sent successfully:", response.data);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.error("Log request failed:", errorMessage);
    throw error;
  }
}

module.exports = Log;