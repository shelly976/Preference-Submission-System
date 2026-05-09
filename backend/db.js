import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({path:'./.env'});

async function connector(){
    console.log('connecting to mongodb...');
    await mongoose.connect(process.env.Mongoose_URL);
    console.log('connected');
}
connector();
const formdata=new mongoose.Schema({
    name:String,
    rollno:String,
    pref1:String,
    pref2:String,
    pref3:String
});

export const FormData=mongoose.model('forms',formdata);