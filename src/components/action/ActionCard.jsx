import {useContext, useEffect, useState} from "react";
import JobsList from "./JobsList.jsx";
import {ActionContext} from "../only-export-components.jsx";
import {Box, Card, CardActions, CardContent, CardHeader, IconButton, LinearProgress, TextField} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ActionCard = ( { index }) => {

    const { actions, handleJobsChange, handleActionEdit, handleActionDelete } = useContext(ActionContext);
    const action = actions[index];
    const [jobs, setJobs] = useState(action.jobs);

    const title = action.action;
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(title);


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

    const handleJobEdit = (index, value) => {
        setJobs((prevJobs) =>
        prevJobs.map((job, i) => (i === index
            ? { ...job, job: value }
            : job)
        ))
    }

    const handleJobDelete = (index) => {
        const newJobs = jobs.filter((job, idx) => idx !== index);

        setJobs(newJobs);
    }

    const handleTitleEdit = () => {
        setIsEditing(true);
    }
    const handleSave = () => {
        setIsEditing(false);
        handleActionEdit(index, editedTitle);
    };

    return (
        <Card sx={{ maxWidth: 350, width: "100%" }}>

            {/* Header */}
            <CardHeader
                sx={{ padding: "1.2rem" }}
                title={
                    isEditing ? (
                        <TextField
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            onBlur={handleSave}
                            onKeyDown={(e) => e.key === "Enter" && handleSave()}
                            size="small"
                            slotProps={{
                                input: {
                                    onFocus: (e) => e.target.select(),
                                },
                            }}
                            autoFocus
                        />
                    ) : (
                        editedTitle
                    )
                }
                action={
                    <Box>
                        <IconButton onClick={addJob}><AddIcon /></IconButton>
                        <IconButton onClick={handleTitleEdit}><EditIcon /></IconButton>
                        <IconButton onClick={() => handleActionDelete(index)}><DeleteIcon /></IconButton>
                    </Box>
                }
            />

            {/* Progress */}
            <LinearProgress variant="determinate" value={progress} />

            {/* Content */}
            <CardContent>
                <JobsList
                    jobList={jobs}
                    onEdit={handleJobEdit}
                    onDelete={handleJobDelete}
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
