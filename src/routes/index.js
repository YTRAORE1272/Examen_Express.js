import { Router } from "express";
import coursesRouter from "./courses.routes.js";
import { authMock } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    time: new Date().toISOString()
  });
});

router.get("/me", authMock(), (req, res) => {
  return res.status(200).json({
    role: req.user.role,
    requestTime: req.requestTime
  });
});

router.use("/courses", coursesRouter);

export default router;
