import React from 'react'
import { useState } from 'react'
import ReactDOM from 'react-dom'

// additional fields is not being inserted! 
const Signup = () => {
  const roles = [{ name: "Manager", extrafield: "none" }, { name: "Customer", extrafield: "block" }, { name: "Chef", extrafield: "block" }, { name: "Employee", extrafield: "block" }]
  const [currentrole, chooseCurrentrole] = useState('');
  const [toggle,settoggle]=useState([styles.style1,styles.style2])
    const handlesubmit = async (e)=>{
        e.preventDefault();
        const data = {
          firstname: e.target.firstname.value,
          lastname: e.target.lastname.value,
          email: e.target.email.value,
          phonenumber: e.target.phonenumber.value,
          createpassword: e.target.createpassword.value,
          confirmpassword: e.target.confirmpassword.value,
        };
        console.log(data);
        const res = await fetch(`http://localhost:5000/${currentrole.name.toLowerCase()}/signup`, {
            method: "POST",
            headers: { 'content-type': "application/json" },
            body:JSON.stringify(data)
        })
      const result = await res.json();
      console.log(result.message);
        if (res.status >= 400) {
            console.log("ERROR")
        } else {
            console.log("SUCCESS")
        }
    }
    return (
      <section>
        <h1>SignUp Page</h1>
        <div style={toggle[0]}>
          <button onClick={()=>{chooseCurrentrole(roles[0]); settoggle([styles.style2,styles.style1])}}>Manager</button>
          <button onClick={()=>{chooseCurrentrole(roles[1]); settoggle([styles.style2,styles.style1])}}>Customer</button>
          <button onClick={()=>{chooseCurrentrole(roles[2]); settoggle([styles.style2,styles.style1])}}>Chef</button>
          <button onClick={()=>{chooseCurrentrole(roles[3]); settoggle([styles.style2,styles.style1])}}>Employee</button>
        </div>
        <form onSubmit={handlesubmit} style={toggle[1]}>
          <label htmlFor="firstname">First Name:</label>
          <input type="text" id="firstname" name="firstname" required />

          <label htmlFor="lastname">Last Name:</label>
          <input type="text" id="lastname" name="lastname" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="phonenumber">Phone Number:</label>
          <input
            type="tel"
            id="phonenumber"
            name="phonenumber"
            pattern="[0-9]{10}"
            required
          />

          <label htmlFor="createpassword">Create Password:</label>
          <input
            type="password"
            id="createpassword"
            name="createpassword"
            required
          />

          <label htmlFor="confirmpassword">Confirm Password:</label>
          <input
            type="password"
            id="confirmpassword"
            name="confirmpassword"
            required
          />
          <lable htmlFor="additionalnotes">Description</lable>
          <textarea id="additionalnotes" name="additionalnotes" style={{ display: currentrole.extrafield  }} ></textarea>
          <button type="submit">Add {currentrole.name}</button>
          <button type="button" onClick={() => {
            settoggle([styles.style1,styles.style2])
          }}>Change Role</button>
        </form>
      </section>
    );
}

const styles = {
  style1: {
    display:"block"
  },
  style2: {
    display:"none"
  }
}
export default Signup;