import {useState} from "react";
import {
    Typography,
    IconButton,
    Checkbox,
    Box,
    TextField,
    Button
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";

const JobEdit = ( { index, value, onEdit, save}) => {
    return (
        <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
                size="small"
                fullWidth
                value={value}
                onChange={(e) => onEdit(e.target.value)}
            />

            <IconButton color="success" size="small" onClick={() => save(index)}>
                <SaveIcon fontSize="small" />
            </IconButton>
        </Box>
    )
}

const JobItem = ( { index, job, onEdit, onDelete, toggleCheckbox }) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
            }}
        >
            {/* Left */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <Checkbox size="small"
                          checked={job.completed}
                          onChange={() => toggleCheckbox(index)}
                              />
                              <Typography variant="body2">{job.job}</Typography>
            </Box>

              {/* Right */}
            <Box sx={{ display: "flex" }}>
                <IconButton size="small" onClick={() => onEdit(index, job)}>
                    <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" onClick={() => onDelete(index)}>
                    <DeleteIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>
    )
}


const JobsList = ( { jobList, onDelete, onEdit, onToggle } ) => {

    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState("");

    const handleEditClick = (index, job) => {
        setEditIndex(index);
        setEditValue(job.job);
    };

    const handleSave = (index) => {
        onEdit(index, editValue);
        setEditIndex(null);
        setEditValue("");
    };

    return (
        <div className="job-list">
            {jobList.map((job, index) => (
                <div className="border-b py-2" key={index}>
                    {editIndex === index
                        ? <JobEdit index={index}
                                   value={editValue}
                                   onEdit={setEditValue}
                                   save={handleSave}
                        />
                        : <JobItem index={index}
                                   job={job}
                                   onEdit={handleEditClick}
                                   onDelete={onDelete}
                                   toggleCheckbox={onToggle}
                        />
                    }
                </div>
            ))}
        </div>
    );
}
export default JobsList
