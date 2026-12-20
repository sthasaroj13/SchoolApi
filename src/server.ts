import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { testConnection } from "./db";
import signupRoute from "./routes/signup.routes";
import loginRoute from "./routes/login.routes";
import { requireAuth } from "./middleware/auth";
import path from "node:path";
import pageRoutes from "./routes/PageContent.routes"
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174", "http://192.168.1.66:5174", "http://192.168.1.78:5174"],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "School API is running" });
});

app.use("/api/signup", signupRoute);
app.use("/api/login", loginRoute);

app.get("/api/me", requireAuth, (req: Request, res: Response) => {
  res.json(res.locals.user);
});
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))
app.use("/api/pages", pageRoutes)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
  testConnection();
});