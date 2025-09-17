const { Router } = require("./routes/ai.review");
const { app } = require("./server/server");

const dotenv = require("dotenv").config();

app.listen(3000, () => {
  console.log("Server is running on PORT : 3000");
});

// Use your API key directly (not recommended for production – better use dotenv)

app.use("/ai", Router);
