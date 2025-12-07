import React,{ useState} from "react";
function MyComponenet(){
    const [name,setName] = useState('Guest');
    const [age,setAge] = useState(0);
    const [isEmployed,setIsEmployed] = useState(false);
    const updateName = () =>{
        setName("Nikhil");//when you use the setter function the component re-renders
    }
    const incAge = () =>{
        setAge(age + 2);
    }
    const updateEmp = () =>{
        setIsEmployed(!isEmployed);
    }
    return(
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>
            <p>Age: {age}</p>
            <button onClick={incAge}>Increment Age</button>
            <p>IsEmployed: {isEmployed? "yes":"no"}</p>
            <button onClick={updateEmp}>ChangeEmpStatus</button>
        </div>
    )
}
export default MyComponenet;