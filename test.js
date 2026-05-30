const Log = require("./logger");

(async () => {
  try {
    const result = await Log(
      "backend",
      "info",
      "handler",
      "Testing logging middleware"
    );
    console.log("Result:", result);
  } catch (error) {
    console.error("Failed to send log:", error.message);
    process.exit(1);
  }
})();