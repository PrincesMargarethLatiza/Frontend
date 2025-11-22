
import { useState } from "react";
import Header from "./components/header";
import UserCards from "./components/UserCards";

function App() {
  const [name , setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users,setUsers] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      name,
      email,
      password};
      setUsers([...users,user]);
      setName('');
      setEmail('');
      setPassword('');
      console.log(users);
  }
  

  return (
    <>
      <Header name = {"Princes Margareth Latiza" } ></Header>
      <div className="grid grid-cols-2 mx-10">
     <form 
      onSubmit={handleSubmit}
      className="form-style ">
      <label className="mt-5 label-style">Name:</label>
      <input type="text" name="name" placeholder="Enter Name" className="input-style" onChange={(e)=> setName(e.target.value)} ></input>
      <label className="label-style">Email:</label>
      <input type="text" name="email" placeholder="Enter Email" className="input-style" onChange={(e)=> setEmail(e.target.value)}></input>
      <label className="label-style">Password:</label>
      <input type="password" name="password" placeholder="Enter Passsword" className="input-style" onChange={(e)=> setPassword(e.target.value)}></input>
      <button className="btn">Save</button>
      </form>
      
      <UserCards users = {users} />
      </div>
    </>
  )
}


export default App 
