import { Router, type Router as ExpressRouter } from "express";
import { scrape } from "../controllers/scrape.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const scrapeRouter: ExpressRouter = Router();

scrapeRouter.use(requireAuth);

scrapeRouter.post("/", scrape);
