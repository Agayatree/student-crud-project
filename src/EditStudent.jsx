import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditStudent() {
const{studentid}= useParams();
const [id,setID] = useState("");
 const [name,setNAME] = useState("");
 const [place,setPLACE]=  useState("");
 const [contact,setCONTACT] = useState("");
 const [gmail,setEMAIL] = useState("");
 const[validation,setValidation]= useState(false);
const navigate=useNavigate();
  
  useEffect(()=>{
 fetch("http://localhost:8000/students/" + studentid)
 .then((res)=>res.json())
 .then((data)=>{
  setID(data.id);
  setNAME(data.name);
  setPLACE(data.place);
  setCONTACT(data.contact);
  setEMAIL(data.gmail);
 })
 .catch((err)=>console.log(err.message));
  },[]);
const handleSubmit=(e)=>{
  e.preventDefault();
  const studentData={id,name,place,contact,gmail};

  fetch("http://localhost:8000/students/" + studentid,{
    method:'PUT',
  headers:{
    "content-type":"application/json"
  },
  body: JSON.stringify(studentData)
 })
  .then((res)=>{
    alert("Student Data updated successfully.");
      navigate("/");
  })
  .catch((err)=>console.log(err.message));
};

return(
    <div className="container">
      <h2><u>Edit Student Details</u></h2>

      <form onSubmit={handleSubmit}>
        <div  className="content-box">
        
     <label htmlFor="id"><b>ID:</b></label>{" "}
      <input type="text" 
      id="id"
       name="id" 
       required value={id} 
       onChange={e=>setID(e.target.value)
      } onMouseDown={()=>setValidation(true)}/>
      {id.length==0 && validation &&<span className="errormsg">Please Enter Your id</span>}
      

    <label htmlFor="name"><b>NAME:</b></label>{" "}
    <input type="text" id="name" name="name" required value={name} onChange={e=>setNAME(e.target.value) } onMouseDown={()=>setValidation(true)}/>{" "}
    {name.length==0 && validation &&<span className="errormsg">Please Enter Your Name</span>}
         
    <label htmlFor="place"><b>PLACE:</b></label>{" "}
  <input type="text" id="place" name="place" required value={place} onChange={e=>setPLACE(e.target.value)} onMouseDown={()=>setValidation(true)}/>{" "}
  {place.length==0 && validation &&<span className="errormsg">Please Enter Your Place</span>}

           
 <label htmlFor="contact"><b>CONTACT:</b></label>{" "}
<input type="number" id="contact" name="contact" required value={contact} onChange={e=>setCONTACT(e.target.value)} onMouseDown={()=>setValidation(true)} />{" "}
{contact.length==0 && validation &&<span className="errormsg">Please Enter Your Contact</span>}
       

<label htmlFor="gmail"><b>EMAIL:</b></label>{" "}<input type="text" id="gmail" name="gmail" required value={gmail} onChange={e=>setEMAIL(e.target.value)}  onMouseDown={()=>setValidation(true)}/>{" "}
{gmail.length==0 && validation &&<span className="errormsg">Please Enter Your Email</span>}
            
  </div>

        <div >
          <button type="submit" className="btn btn-save">Update</button>{" "}

          <Link to="/" className="btn btn-back">Back</Link>
        </div>

      </form>
    </div>
  
  );
}
export default EditStudent;