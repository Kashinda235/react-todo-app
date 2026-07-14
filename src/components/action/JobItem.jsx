import {
    Typography,
    IconButton,
    Checkbox,
    Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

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

export default JobItem;