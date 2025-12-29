import express from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '../controller/user.controller.js'
import { userValidationRules, validate } from "../middleware/validateUser.js"
import { protect } from "../middleware/auth.js"
const router = express.Router();


router.post("/", userValidationRules, validate, createUser);
router.put("/:id", userValidationRules, validate, updateUser);
router.get("/:id", getUserById); // READ ONE
router.put("/:id", updateUser); // UPDATE
router.delete("/:id", deleteUser); // DELETE
router.get("/", protect, getUsers);
router.delete("/:id", protect, deleteUser);

export default router;
