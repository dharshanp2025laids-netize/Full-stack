import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"
import API from "../component/api"

function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState("");
    const [count, setCount] = useState(0);
    //function displaydata(){
    //setUserdata(location)
    // console.log(userdata)
    //}
    useEffect(()=>{
       setUserdata(location.state);
       console.log(userdata);
       
    }) 
    const checkendpoint = async ()=>{
        const response = await API.get("/api/get");
        console.log(response.data,response.message);
    }

    return(
    <><button onClick={checkendpoint}>button</button></>
    ); 
}
export default Dashboard;