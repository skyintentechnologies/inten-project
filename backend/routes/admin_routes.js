import express from "express";
import { allDetails, courseActive, courseDeactive, createCourse } from "../controllers/admin_controller.js";
import userAuth from "../middleware/userAuth.js";
import adminAuth from "../middleware/adminAuth.js";
import { uploadFiles } from "../middleware/multer.js";

const adminRouter = express.Router();

adminRouter.get("/admin/allDetails", userAuth, adminAuth, allDetails)
adminRouter.post("/admin/course/active", userAuth, adminAuth, courseActive);
adminRouter.post("/admin/course/deactive", userAuth, adminAuth, courseDeactive);
adminRouter.post("/admin/course/create", userAuth, adminAuth, uploadFiles, createCourse)

export default adminRouter;