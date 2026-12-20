import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { testConnection } from "./db";
import signupRoute from "./routes/signup.routes";
import loginRoute from "./routes/login.routes";
import { requireAuth } from "./middleware/auth";
import pageRoutes from "./routes/PageContent.routes";

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
      "http://192.168.1.66:5174",
      "http://192.168.1.78:5174",
      "https://suryamukhi.vercel.app",
    ],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "School API is running" });
});

app.use("/api/signup", signupRoute);
app.use("/api/login", loginRoute);

app.get("/api/me", requireAuth, (_req: Request, res: Response) => {
  res.json(res.locals.user);
});

app.use("/api/pages", pageRoutes);

// run a normal server only on your own computer, not on Vercel
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`API running on port ${PORT}`);
    testConnection();
  });
}

export default app;