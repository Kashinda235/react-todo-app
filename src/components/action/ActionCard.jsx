import {useContext, useEffect, useState} from "react";
import JobsList from "./JobsList.jsx";
import {ActionContext} from "../only-export-components.jsx";
import CardActionMenu from "../utils/CardActionMenu.jsx";

import {
    Box,
    Card,
    CardActions,
    CardContent,
    CardHeader,
    IconButton,
    LinearProgress,
    TextField,
    Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {MoreVertical, Plus} from "lucide-react";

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
        <div className="card">

            {/* Top Accent Line */}
            <div className="h-1 bg-indigo-500 w-full" />

            <div className="p-5">

            {/* Card Header */}
            <div className="flex items-center justify-between mb-4">
                {
                    isEditing ? (
                        <input
                            type="text"
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            onBlur={handleSave}
                            onKeyDown={(e) => e.key === "Enter" && handleSave()}
                            autoFocus
                            onFocus={(e) => e.target.select()}
                            className="text-slate-800 text-xl focus:outline-none focus:muted bg-transparent"
                        />
                    ) : (
                        <Typography variant="h6"
                                    className="font-bold text-slate-800"
                                    onClick={handleTitleEdit}
                        >
                            {editedTitle}
                        </Typography>
                    )
                }

                <div className="flex items-center gap-1">
                    <IconButton onClick={addJob} size="small" className="text-slate-400 hover:text-indigo-600">
                        <Plus className="w-4 h-4" />
                    </IconButton>
                    <CardActionMenu
                        onAddTask={addJob}
                        onEdit={handleTitleEdit}
                        onDelete={() => handleActionDelete(index)}
                    />
                    {/*<IconButton size="small" className="text-slate-400 hover:text-slate-600">*/}
                    {/*    <MoreVertical className="w-4 h-4" />*/}
                    {/*</IconButton>*/}

                    {/*<IconButton onClick={handleTitleEdit}><EditIcon /></IconButton>*/}
                    {/*<IconButton onClick={() => handleActionDelete(index)}><DeleteIcon /></IconButton>*/}
                </div>
            </div>
            </div>

            {/* Progress */}
            <LinearProgress variant="determinate" value={progress} />

            {/* Content-Jobs List */}
            <Box
                sx={{
                    height: 200, // ~3 items
                    overflowY: "auto",

                    /* Custom scrollbar */
                    "&::-webkit-scrollbar": {
                        width: "6px",
                    },
                    "&::-webkit-scrollbar-track": {
                        background: "transparent",
                    },
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "#cbd5e1",
                        borderRadius: "6px",
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                        backgroundColor: "#94a3b8",
                    },
                }}
            >
            <JobsList
                jobList={jobs}
                onEdit={handleJobEdit}
                onDelete={handleJobDelete}
                onToggle={toggleJobs}
            />
            </Box>


            {/* Footer */}
            <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex justify-between">
                <span>{jobs.filter(t => t.completed).length} of {jobs.length} done</span>
            </div>
            <CardActions>
                {/* You can add buttons here later */}
            </CardActions>

        </div>
    );
};

export default ActionCard
