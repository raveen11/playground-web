import { Router, type Router as ExpressRouter } from "express";
import {
  createCompanyUser,
  getCompanyUsers,
  manuallAcceptUser,
} from "../controllers/company.controller.js";
import {
  requireAuth,
  requireRole,
} from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { createCompanyUserSchema } from "../schemas/auth.schemas.js";

export const companyRouter: ExpressRouter = Router();

companyRouter.use(requireAuth);

companyRouter.get("/users", getCompanyUsers);

companyRouter.post(
  "/users",
  requireRole("company_admin", "super_admin"),
  validateBody(createCompanyUserSchema),
  createCompanyUser,
);

companyRouter.patch(
  "/users/:id/accept-invite",
  requireRole("company_admin", "super_admin"),
  manuallAcceptUser,
);