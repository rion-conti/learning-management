import express from "express";

import { testListCourses } from "../controllers/testController";

const router = express.Router();

router.get("/shape/user", testListCourses);

export default router;
