import {Outlet} from 'react-router-dom';

function AuthLayout() {
    return (
        <div className="flex pt-20 min-h-svh justify-center p-6">
            <div className="w-full max-w-sm">
                <Outlet />
            </div>
        </div>
    )
}

export default AuthLayout