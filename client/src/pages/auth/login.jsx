

// import CommonForm from "@/components/Common/form";
// import { LoginFormControls} from "@/config";
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { Link } from "react-router-dom";


// const initialState = {
//     email : '',
//     password : ''
// };


// function AuthLogin() {
//     const [formData, setFormData] = useState(initialState)
//     const dispatch = useDispatch();
//     const {toast} = useToast();


//     function onSubmit(event) {
//         event.preventDefault();

//         dispatch(loginUser(formData)).then((data) => {
//             if(data?.payload?.success) {
//                 toast({
//                     title : data?.payload?.message,
//                 })
//             } else {
//                 toast({
//                     title : data?.payload?.message,
//                     variant: 'destructive',
//                 });
//             }
//         });
//       }

//     return (
//         <div className="mx-auto w-full max-w-md space-y-6 ">
//             <div className="text-center">
//                 <h1 className="text-3xl font-bold tracking-tight text-foreground">
//                     Sign in to your account
//                 </h1>
//                 <p className="mt-2">
//                     Don't have an Account
//                     <Link className="font-medium ml-2 text-primary" to='/auth/Register'>
//                     Register
//                     </Link> 
//                 </p>
//             </div>
//             <CommonForm
//              formControls={LoginFormControls}
//              buttonText={"Sign In"}
//              formData={formData}
//              setFormData={setFormData}
//              onSubmit={onSubmit}
//             /> 
//         </div>
//     );
// }

// export default AuthLogin;


import CommonForm from "@/components/Common/form";
import { LoginFormControls } from "@/config";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { loginUser } from "../../store/auth-slice/index"; // Fixed: Added missing loginUser action import

// Fixed: Imported direct toast from sonner instead of the obsolete useToast hook
import { toast } from "sonner"; 

const initialState = {
    email: '',
    password: ''
};

function AuthLogin() {
    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    
    // Fixed: Removed the broken "const {toast} = useToast();" line

    // function onSubmit(event) {
    //     event.preventDefault();
    //     console.log("Submitting login form data...", formData);

    //     dispatch(loginUser(formData)).then((data) => {
    //         if (data?.payload?.success) {
    //             // Fixed: Updated to Sonner success format
    //             toast.success(data?.payload?.message || "Signed in successfully!");
    //         } else {
    //             // Fixed: Updated to Sonner error format (replaces variant: 'destructive')
    //             toast.error(data?.payload?.message || "Invalid credentials!");
    //         }
    //     });
    // }

    function onSubmit(event) {
    // 1. Immediately freeze the browser event chain
    event.preventDefault();
    event.stopPropagation(); 

    console.log("Submitting login form data...", formData);

    try {
        dispatch(loginUser(formData))
            .then((data) => {
                console.log("Response data received from backend:", data);

                if (!data || !data.payload) {
                    console.error("Redux action payload returned empty!");
                    return;
                }

                if (data.payload.success) {
                    // Safe alert test to physically halt the page before any redirect can break it
                    alert(`Success: ${data.payload.message || "Signed in!"}`);
                } else {
                    alert(`Failed: ${data.payload.message || "Invalid credentials"}`);
                }
            })
            .catch((promiseError) => {
                console.error("Error inside the network completion chain:", promiseError);
            });
    } catch (executionError) {
        console.error("Top-level form execution crash intercepted:", executionError);
    }
}


    return (
        <div className="mx-auto w-full max-w-md space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    Sign in to your account
                </h1>
                <p className="mt-2">
                    Don't have an Account
                    <Link className="font-medium ml-2 text-primary" to='/auth/register'>
                        Register
                    </Link> 
                </p>
            </div>
            <CommonForm
                formControls={LoginFormControls}
                buttonText={"Sign In"}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
            /> 
        </div>
    );
}

export default AuthLogin;
