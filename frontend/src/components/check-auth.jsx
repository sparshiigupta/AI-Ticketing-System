import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CheckAuth({children, protectedRoute}) {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
        const token = localStorage.getItem("token");
        if(protectedRoute && !token){
            navigate("/login");
        } else if(!protectedRoute && token){
            navigate("/");
        } else {
            setLoading(false);
        }
    }, [navigate, protectedRoute])
    if(loading){
        return <div>Loading...</div>
    }
    return children;
}

export default CheckAuth;