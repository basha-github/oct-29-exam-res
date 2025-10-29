import React, { useState } from "react";

import "./exam.css";
import axios from "axios";

export default function ExamResult() {

const [rollno,setRollno] = useState('');

const [student,setStudent] = useState(null);


const getRollNo = (e:any)=>{
//console.log(e.target.value);
    setRollno(e.target.value);
}

const showRes = (e:FormDataEvent)=>{
    e.preventDefault();

    console.log(rollno);

    axios.get("http://localhost:8080/jntu/exam/res?rollNo="+rollno)
    .then(
        (res)=>{
            setStudent(res.data);
        }
    );
}

  return (
    <div>
      <form className="result">
        <div className="mb-3">
          <input
          onChange={getRollNo}
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="enter roll no"
          />
        </div>
        <button 
        onClick={showRes}
        type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
{student == null?"":
<div>
 <table className="table">
  <thead>
    <tr>
      <th scope="col">RollNo</th>
      <th scope="col">Name</th>
      <th scope="col">College</th>
      <th scope="col">Branch</th>
      <th scope="col">Maths</th>
      <th scope="col">Science</th>
      <th scope="col">English</th>
      
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">{student.rollNo}</th>
      <td>{student.name}</td>
      <td>{student.college}</td>
      <td>{student.branch}</td>
      <td>{student.maths}</td>
      <td>{student.sci}</td>
      <td>{student.eng}</td>
    </tr>
   
  </tbody>
</table>  
</div>
}

    </div>
  );
}
