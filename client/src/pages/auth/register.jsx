import CommonForm from "@/components/Common/form";
import { registerFormControls } from "@/config";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// Ensure this import line is present at the top of register.jsx
import { useDispatch } from "react-redux";
import { registerUser } from "../../store/auth-slice/index"; // Fixed: Added missing registerUser action import
import { toast } from "sonner"; 



const initialState = {
    userName : '',
    email : '',
    password : ''
}


function AuthRegister() {
    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    

  function onSubmit(event) {
     event.preventDefault();
     dispatch(registerUser(formData)).then((data) => {
            if (data?.payload?.success) {
                toast.success(data?.payload?.message || "Account created successfully!");
                navigate("/auth/login"); // Seamless automatic routing back to login form
            } else {
                toast.error(data?.payload?.message || "Registration failed!");
            }
        });
  }

// Console.log(formData); 

    return (
        <div className="mx-auto w-full max-w-md space-y-6 ">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    Create new account 
                </h1>
                <p className="mt-2">
                    Already have an account
                    <Link className="font-medium ml-2 text-primary hover:underline" to='/auth/login'>
                    Login
                    </Link> 
                </p>
            </div>
            <CommonForm
             formControls={registerFormControls}
             buttonText={"Sign Up"}
             formData={formData}
             setFormData={setFormData}
             onSubmit={onSubmit}
            /> 
        </div>
    );
}

export default AuthRegister;