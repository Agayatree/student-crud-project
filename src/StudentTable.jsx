import { Link, useNavigate } from "react-router-dom";
import './App.css';
import { useEffect, useState } from "react";



 function StudentTable(){
 const[students,setstudents]=useState([]);//initalizing as an empty array
 const navigate=useNavigate();
 const DisplayDetails=(id)=>{
  navigate("/student/view/"+id);
 }
  const EditDetails=(id)=>{
  navigate("/student/edit/"+id);
 }
const RemoveDetails=(id)=>{
  if(window.confirm("Are you sure you want to delete?")){fetch("http://localhost:8000/students/" + id,{
    method:'PUT',
  headers:{
    "content-type":"application/json"
  },
  body: JSON.stringify(studentData)
 })
  .then((res)=>{
    alert(" Removed Student Data  successfully.");
      window.location.reload();
  })
  .catch((err)=>console.log(err.message))
};

}

  useEffect(() => {
  fetch("http://localhost:8000/students")
    .then((res) => res.json())
    .then((data) => setstudents(data))
    .catch((err) => console.log(err.message));
}, []);

  
  return(
    <div className="container">
      <h2>Student Records</h2>

      <div className="table-container">
    <Link to="/student/create" className="btn btn-add">Add new student</Link>
    
        <table>
        <thead>
          <tr>
          <th>Sl No.</th>
          <th>NAME</th>
          <th>PLACE</th>
          <th>CONTACT</th>
          <th>EMAIL</th>
          <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
      {students && students.map((item,index) => (
     <tr key={item.id}>
    <td>{index+1}</td>
    <td>{item.name}</td>
    <td>{item.place}</td>
    <td>{item.contact}</td>
    <td>{item.gmail}</td>
    <td>
      <button onClick ={()=>DisplayDetails(item.id)} className="btn btn-info">view</button>
      <button onClick={()=>{EditDetails(item.id)}}className="btn btn-primary">Edit</button>
      
      <button onClick={()=>{RemoveDetails(item.id)}}className="btn btn-danger">Delete</button>
    </td>
  </tr>
))}</tbody>
     </table>
      </div>
    </div>
  );
}
export default StudentTable;