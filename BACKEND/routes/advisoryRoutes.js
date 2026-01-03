import express from "express";
import {
  createAdvisory,
  getAdvisories
} from "../controllers/advisoryController.js";

const router = express.Router();

router.post("/", createAdvisory);
router.get("/", getAdvisories);

export default router;
