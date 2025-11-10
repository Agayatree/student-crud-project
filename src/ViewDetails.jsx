import { useEffect, useState } from "react";
import { Link , useParams} from "react-router-dom";

function ViewDetails(){
  const{studentid}= useParams();
  const[studentData,setstudentData]=useState({});
  useEffect (()=>{
 fetch("http://localhost:8000/students/" + studentid)
 .then((res)=>res.json())
 .then((data)=>setstudentData(data))
 .catch((err)=>console.log(err.message))
  },[]);
  return(
   <div className="container">
    <h1>Student Details</h1>

    {studentData && <div className="details">
   <p><strong>ID:</strong>{studentData.id}</p>
   <p><strong>NAME</strong>{studentData.name}</p>
   <p><strong>PLACE:</strong>{studentData.place}</p>
   <p><strong>CONTACT:</strong>{studentData.contact}</p>
   <p><strong>EMAIL:</strong>{studentData.gmail}</p>
    </div>}

    <Link to="/" className="btn btn-back">Back</Link>
   </div>
    
  );
}
export default ViewDetails;