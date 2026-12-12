import express from "express";

import * as itemController from "../controllers/itemController.js";

const router = express.Router();

router.get("/", itemController.getItems);
router.post("/", itemController.createItem);
router.put("/:id", itemController.editItem);
router.delete("/:id", itemController.deleteItem);

router.get("/filter", itemController.filterItems);

export default router;
