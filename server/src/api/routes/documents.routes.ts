import { Router, type Router as ExpressRouter } from "express";
import {
  getDocuments,
  uploadDocument,
} from "../controllers/documents.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

export const documentsRouter: ExpressRouter = Router();

documentsRouter.use(requireAuth);

documentsRouter.get("/", getDocuments);
documentsRouter.post("/", upload.single("file"), uploadDocument);
