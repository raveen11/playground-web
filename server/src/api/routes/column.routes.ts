import { Router, type Router as ExpressRouter } from "express";
import {
  updateColumn,
  deleteColumn,
} from "../controllers/column.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { updateColumnSchema } from "../schemas/board.schemas.js";

export const columnRouter: ExpressRouter = Router();

columnRouter.use(requireAuth);

columnRouter.patch("/:columnId", validateBody(updateColumnSchema), updateColumn);
columnRouter.delete("/:columnId", deleteColumn);
