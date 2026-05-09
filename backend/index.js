import { FormData } from "./db.js";
import express from 'express';
import cors from 'cors';                

const app=express();
app.use(cors());
app.use(express.json());

app.post('/',async(req ,res)=>{
    const {name,rollno,pref1,pref2,pref3}=req.body;
    const data=await FormData.create({
        name:name,
        rollno:rollno,
        pref1:pref1,
        pref2:pref2,
        pref3:pref3
    });
    if(data){
        res.send('successfully added');
    }else{
        res.send('something went wrong');
    }
});
app.delete('/',async(req,res)=>{
    const {rollno}=req.body;
    const data=await FormData.findOneAndDelete({
        rollno:rollno
    });
    res.send('deleted successfully');
});
app.put('/',async (req,res)=>{
    const {rollno}=req.body;
    const {pref1,pref2,pref3}=req.body;
    const data=await FormData.findOneAndUpdate({
      rollno:rollno
    },{pref1:pref1,pref2:pref2,pref3:pref3},{new:true});
    if(data){
       res.send('updated successfully');
    }else{
        res.send('not found');
    }               
});

app.listen(3000,()=>{console.log("listening on port 3000")});