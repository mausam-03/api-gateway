import express from "express";
import services from "../config/services.js";
import { createProxy } from "../utils/proxy.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
//pulic routes
router.use("/auth", createProxy(services.Auth_Service, {"^/api/auth": "" }));
//protected routes
router.use(
  "/users",
  authMiddleware,
  createProxy(services.USER_SERVICE, { "^/api/users": "" })
);

router.use(
  "/certificates",
  authMiddleware,
  createProxy(services.CERT_SERVICE, { "^/api/certificates": "" })
);

export default router;
