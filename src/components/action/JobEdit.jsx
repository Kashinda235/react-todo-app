import {Box, Checkbox, IconButton, TextField} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const JobEdit = ({
                     index,
                     job,
                     toggleCheckbox,
                     value,
                     onEdit,
                     save,
                     cancel,
                 }) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                border: "1px solid gray",
                borderColor: "divider",
                borderRadius: 1,
                px: 0,
                py: 0,
                gap: 0.5,
                backgroundColor: "background.paper",
                "&:focus-within": {
                    borderColor: "primary.main",
                },
            }}
        >
            <Checkbox
                size="small"
                checked={job.completed}
                onChange={() => toggleCheckbox(index)}
            />

            <TextField
                size="small"
                variant="standard" // 👈 removes boxy look
                fullWidth
                value={value}
                onChange={(e) => onEdit(e.target.value)}
                onBlur={() => save(index)}
                onKeyDown={(e) => e.key === "Enter" && save(index)}
                slotProps={{
                    input: {
                        disableUnderline: true, // 👈 Clean, modern alternative to InputProps
                        onFocus: (e) => e.target.select(),
                    },
                }}
                autoFocus
            />

            <IconButton size="small" onClick={() => save(index)}>
                <CheckIcon fontSize="small" />
            </IconButton>

            <IconButton size="small" onClick={() => cancel(index)}>
                <CloseIcon fontSize="small" />
            </IconButton>
        </Box>
    );
};

export default JobEdit;