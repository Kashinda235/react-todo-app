import ActionsList from "./action/ActionsList.jsx";
import {Typography} from "@mui/material";

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-800">
            <Typography variant="h4" className="font-bold text-slate-900 mb-6 tracking-tight">
                Dashboard
            </Typography>

            <ActionsList />
        </div>
    )
}
export default Dashboard
