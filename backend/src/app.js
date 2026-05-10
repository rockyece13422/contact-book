import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
