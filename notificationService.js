require("dotenv").config();
const axios = require("axios");
const Log = require("./logger");

const priorityMap = {
  Result: 3,
  Placement: 2,
  Event: 1
};

async function getNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
      }
    );

    const notifications = response.data.notifications;

    await Log(
      "frontend",
      "info",
      "api",
      `Fetched ${notifications.length} notifications`
    );

    const top10 = notifications
      .sort((a, b) => {
        const priorityDiff =
          (priorityMap[b.Type] || 0) -
          (priorityMap[a.Type] || 0);

        if (priorityDiff !== 0) return priorityDiff;

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      })
      .slice(0, 10);

    console.log("\n===== TOP 10 NOTIFICATIONS =====\n");

    top10.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.Type} | ${item.Message} | ${item.Timestamp}`
      );
    });

  } catch (error) {
    await Log(
      "frontend",
      "error",
      "api",
      error.message
    );

    console.error(error.response?.data || error.message);
  }
}

getNotifications();