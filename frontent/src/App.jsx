import './App.css';
import axios from 'axios';
import { useState,useEffect } from "react";

export default function Home(){
  const [pref1,setpref1]=useState('');
  const [pref2,setpref2]=useState('');
  const [pref3,setpref3]=useState('');
  const [sdata,setsdata]=useState('')
  const [submit,setsubmit]=useState(false);
  const [updating,setupdating]=useState(false);

  useEffect(() => {
  const d = localStorage.getItem('form');

  if (d) {
    if (d === 'yes') {
      setsubmit(true);
    } else {
      setsubmit(false);
      setsdata(d);
    }
  } else {
    setsubmit(true);
  }
}, []);

  return(<div id='main'>
    <h2>Submit your preference order for different NSS departments and activities.</h2>
   {submit && <div id='form'>
    <div><b><h4>Preference Submission Form</h4></b></div><br></br><br></br>
    <div><input placeholder="Name" id="name"></input></div>
    <br></br>
    <div><input placeholder="Rollno" id="rollno"></input></div>
    <br></br>
    <div>
        <input list="Preferences" placeholder='Preference1' value={pref1}
        onChange={(e) => setpref1(e.target.value)}
        ></input>
        <datalist id="Preferences">
            <option value="WEB" />
            <option value="DESIGN" />
            <option value="MnPR," />
        </datalist>
    </div>
    <br></br>
    <div>
        <input list="Preferences" placeholder='Preference1'  value={pref2}
        onChange={(e) => setpref2(e.target.value)}></input>
        <datalist id="Preferences">
            <option value="WEB" />
            <option value="DESIGN" />
            <option value="MnPR," />
        </datalist>
    </div>
    <br></br>
    <div>
        <input list="Preferences" placeholder='Preference1' value={pref3}
        onChange={(e) => setpref3(e.target.value)}
        ></input>
        <datalist id="Preferences">
            <option value="WEB" />
            <option value="DESIGN" />
            <option value="MnPR," />
        </datalist>
    </div>
   <br></br>
   <div><button id='button' onClick={async ()=>{
      const user={
        name:document.getElementById('name').value,
        rollno:document.getElementById('rollno').value,
        pref1:pref1,
        pref2:pref2,
        pref3:pref3
      }
      setupdating(true);
      await axios.post('http://localhost:3000',user);
      localStorage.setItem('form',JSON.stringify(user));
        const data=localStorage.getItem('form');
        setsdata(data);
      setsubmit(false);
      console.log(data);
   }}><b>Submit</b></button></div>
    </div>}
  {submit==false && <div id='form'>
    <div><b><h4>Submitted Form</h4></b></div><br></br><br></br>
    <div>Name : {sdata && JSON.parse(sdata).name}</div>
    <br></br>
    <div>Rollno : {sdata && JSON.parse(sdata)?.rollno}</div>
    <br></br>
    <div>
        <div>Preference1 : {sdata && JSON.parse(sdata)?.pref1}</div>
    </div>
    <br></br>
    <div>
       <div>Preference2 : {sdata && JSON.parse(sdata)?.pref2}</div>
    </div>
    <br></br>
    <div>
        <div>Preference : {sdata && JSON.parse(sdata)?.pref3}
    </div>
    <br></br>
    <div id='buttons'>
      <div><button id='updatebutton' onClick={async()=>{
        if(updating){
        setsubmit(true);
         const user={
        name:document.getElementById('name').value,
        rollno:document.getElementById('rollno').value,
        pref1:pref1,
        pref2:pref2,
        pref3:pref3
      }
      localStorage.setItem('form',JSON.stringify(user));
        const data=localStorage.getItem('form');
        setsdata(data);
    }else{
        await axios.put('http://localhost:3000',{
          data:{
          rollno:JSON.parse(sdata).rollno,
          pref1:pref1,
          pref2:pref2,
          ref3:pref3
          }}
        );
        setupdating(false);
    }
      }}>Update</button></div>
      <div><button id='deletebutton' onClick={async ()=>{
        localStorage.setItem('form','yes');
        await axios.delete('http://localhost:3000',{
          data:{rollno:JSON.parse(sdata).rollno}
        });
        setsubmit(true);
      }}
      >Delete</button>
    </div>
    </div>
    </div>    
    </div>}
  </div>);
}