import { Outlet } from "react-router-dom";



function AuthLayout() {
    return(
        <div className="flex min-h-screen w-full">
            <div className="hidden lg:flex item-center justify-center bg-black px = 12 w-0.5">
                <div className="max-w-md space-y-6 text-center text-primary-foreground">
                    <h1 className="text-4xl font-extrabold tracking-tight">
                        Welcome to Ecommerce shopping
                    </h1>
                </div>
                <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
    
}
export default AuthLayout;