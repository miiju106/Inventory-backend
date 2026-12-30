const http = require("http");
const app = require("./src/app");
const { connectDB } = require("./src/db/connectDB");
const { init } = require('./socket');
require("dotenv").config();

const PORT = process.env.PORT;
const server = http.createServer(app);

// init socket
init(server)





async function startServer() {
  await connectDB();
  

  server.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
  });
}

startServer();



