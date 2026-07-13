import {useContext, useEffect, useState} from "react";
import JobsList from "./JobsList.jsx";
import {ActionContext} from "../only-export-components.jsx";

// Dummy components (replace with your actual ones)
const Title = ( {title} ) => (
    <h2 className="text-2xl font-semibold !text-gray-800">
        {title}
    </h2>
);

const ProgressBar = () => (
    <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
        <div className="bg-blue-500 h-3 rounded-full w-2/3"></div>
    </div>
);

const ActionCard = ( { index }) => {

    const { actions, handleJobsChange } = useContext(ActionContext);
    const action = actions[index];
    const [jobs, setJobs] = useState(action.jobs);

    const title = action.action;

    useEffect(() => {
        handleJobsChange(index, jobs);
    }, [jobs, handleJobsChange, index]);

    const addJob = () => {
        const job = {
            job: '', completed: false
        }
        setJobs((prevJobs) => [job, ...prevJobs]);
    }

    const toggleJobs = (idx) => {
        setJobs((prevJobs) =>
            prevJobs.map((job, id) =>
            id === idx
            ? { ...job, completed: !job.completed }
            : job
            )
        );
    }

    const completedCount = jobs.filter(job => job.completed).length;
    const progress = (completedCount / jobs.length) * 100;

    const handleEdit = (index, value) => {
        setJobs((prevJobs) =>
        prevJobs.map((job, i) => (i === index
            ? { ...job, job: value }
            : job)
        ))
    }

    const handleDelete = (index) => {
        const newJobs = jobs.filter((job, idx) => idx !== index);

        setJobs(newJobs);
    }

    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-4">

            {/* Title Section */}
            <div className="border-b pb-3">
                <Title title={title} />
                <button onClick={addJob}> + </button>

                {/* Progress Bar */}
                <div className="progress-container">
                    <div
                        className="progress-bar"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <p>{completedCount} / {jobs.length} completed</p>
            </div>

            {/* Progress Section */}
            <div>
                <p className="text-sm text-gray-500 mb-1">Progress</p>
                <ProgressBar />
            </div>

            {/* Jobs List Section */}
            <div>
                <p className="text-sm text-gray-500 mb-2">Available Jobs</p>
                {/*<JobsList />*/}

                <JobsList
                    jobList={jobs}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggle={toggleJobs}
                />
            </div>

        </div>
    );
};

export default ActionCard
