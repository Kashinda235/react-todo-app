import ActionsList from "./action/ActionsList.jsx";

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

            <ActionsList />
        </div>
    )
}
export default Dashboard
