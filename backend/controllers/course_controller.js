import courseModel from "../models/course_schema.js";

export const getAllCourses = async (req,res) =>{

    try {
        const courses = await courseModel.find()
        res.json({
            courses
        })  
    } 
    catch (error) {
        return res.json({success: true, message:error.message})
    }
}

export const getSingleCourse = async (req,res) =>{
    try {
        const course = await courseModel.findById(req.params.id);
        res.json({
            course
        })
    }
    catch (error) {
        return res.json({success:false, message:error.message})
    }
}

export const getActiveCourses = async (req,res) =>{
    try{
        const courses = await courseModel.find({active:true})
        res.json({
            courses,
        })
        
    }
    catch(error){
        return res.json({success: true, message:error.message});
    }
}