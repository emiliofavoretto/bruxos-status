import express from "express";
import {getAllBruxos, getBruxosbyId, createBruxo, deleteBruxos, updateBruxos} from "../controllers/bruxosController.js";

const routes = express.Router();

routes.get("/", getAllBruxos);
routes.get("/:id", getBruxosbyId);
routes.post("/", createBruxo);
routes.delete("/:id", deleteBruxos);
routes.put("/:id", updateBruxos);

export default routes;