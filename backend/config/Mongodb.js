import mongoose from "mongoose";

const Db_connection = () =>{
    mongoose.connect("mongodb://localhost:27017/Skyinten")
    .then(console.log("Database is connected"));
}

export default Db_connection;