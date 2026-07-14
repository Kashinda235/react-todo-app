import {useContext, useEffect, useState} from "react";
import JobsList from "./JobsList.jsx";
import {ActionContext} from "../only-export-components.jsx";
import {Box, Card, CardActions, CardContent, CardHeader, IconButton, LinearProgress} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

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
        console.log("This effect");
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
        <Card sx={{ maxWidth: 350, width: "100%" }}>

            {/* Header */}
            <CardHeader
                sx={{ padding: "1.2rem" }}
                title={title}
                action={
                    <Box>
                        <IconButton onClick={addJob}><AddIcon /></IconButton>
                        <IconButton><EditIcon /></IconButton>
                        <IconButton><DeleteIcon /></IconButton>
                    </Box>
                }
            />

            {/* Progress */}
            <LinearProgress variant="determinate" value={progress} />

            {/* Content */}
            <CardContent>
                <JobsList
                    jobList={jobs}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggle={toggleJobs}
                />
            </CardContent>

            {/* Footer */}
            <CardActions>
                {/* You can add buttons here later */}
            </CardActions>

        </Card>
    );
};

export default ActionCard
