import courseModel from "../models/course_schema.js";
import userModel from "../models/user_schema.js"


export const createCourse = async(req,res) =>{
    try {

        const {name, description, price, duration, category, createdBy} = req.body;
        const image = req.file;

        await courseModel.create({
            name,
            description,
            category,
            createdBy,
            image: image?.path,
            duration,
            price
        });

        return res.json({success: true, message: "Course Created Successfully"})

    } 
    catch (error) {
        return res.json({success:false, message:error.message});
    }
}

export const allDetails = async (req,res) =>{
    try {

        const usersCount = await userModel.countDocuments({});
        const coursesCount = await courseModel.countDocuments({});
        const activeCourses = await courseModel.find({active:true},{name:1})
        const nonActiveCourses = await courseModel.find({active:false},{name:1})
        const verifiedUsers = await userModel.find({isAccountVerified:true},{name:1})
        const unVerfiedUsers = await userModel.find({isAccountVerified: false},{name:1})
        const allUsers = await userModel.find({}, {name:1})
        const allCourses = await courseModel.find({}, {name:1})
        const userRoles = await userModel.find({}, {name:1, role:1})

        return res.json({success: true,
            number_of_users: usersCount,
            number_of_courses: coursesCount,
            active_courses: activeCourses,
            non_active_courses: nonActiveCourses,
            verified_users: verifiedUsers,
            un_verified_users: unVerfiedUsers,
            all_users: allUsers,
            all_courses: allCourses,
            user_roles: userRoles
        })

    } 
    catch (error) {
        return res.json({success:true, message: error.message});
    }
}

export const courseActive = async (req,res) =>{
    try {
        const {name} = req.body;
        if(!name){
            return res.json({success:false, message: "Enter The Course Name "})
        }

        const course = await courseModel.findOne({name});


        if(!course){
            return res.json({success:false, message: "No such Course"})
        }

        if(course.active === true){
            return res.json({success: true, message: "Course is Already in Active State"})
        }
        else{
            course.active = true
            await course.save();
        }

        return res.json({success: true, message: `${name} Course is Now Activated`})

    } 
    catch (error) {
        return res.json({success:true, message:error.message})    
    }
}


export const courseDeactive = async (req,res) =>{
    try {
        const {name} = req.body;
        if(!name){
            return res.json({success:false, message: "Enter The Course Name "})
        }
        
        const course = await courseModel.findOne({name});

        if(!course){
            return res.json({success:false, message: "No such Course"})
        }

        if(course.active === false){
            return res.json({success: true, message: "Course is Already in Deactive State"})
        }
        else{
            course.active = false
            await course.save();
        }

        return res.json({success: true, message: `${name} Course is Now Deactivated`})

    } 
    catch (error) {
        return res.json({success:true, message:error.message})    
    }
}