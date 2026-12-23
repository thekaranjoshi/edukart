const mongoose = require("mongoose");
const config = require("./config");
const createApp = require("./app");

async function start() {
  config.assertValid();
  await mongoose.connect(config.mongoUri);
  console.log("Database connected");
  createApp().listen(config.port, (error) => {
    if (error) throw error;
    console.log(`Server is running on port ${config.port}`);
  });
}

start().catch((error) => {
  console.error(`Could not start the server: ${error.message}`);
  process.exit(1);
});
