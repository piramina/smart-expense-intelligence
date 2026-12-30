import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import User from "./models/User.js";

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {

    if (!/^[a-f0-9]{64}$/i.test(process.env.JWT_SECRET || "")) {
      throw new Error("JWT_SECRET is missing or invalid");
    }
    await connectDB();
    await User.init();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.name);
    process.exit(1);
  }
};

startServer();