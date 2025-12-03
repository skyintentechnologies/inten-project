import express from "express";
import { getActiveCourses, getAllCourses, getSingleCourse } from "../controllers/course_controller.js";
import userAuth from "../middleware/userAuth.js"
import adminAuth from "../middleware/adminAuth.js"
import { uploadFiles } from "../middleware/multer.js";

const courseRouter = express.Router();

courseRouter.get("/courses/all", getAllCourses);
courseRouter.get("/courses/:id", getSingleCourse);
courseRouter.get("/courses/all/active", getActiveCourses);

export default courseRouter;