import React from "react";
import { useState } from "react";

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