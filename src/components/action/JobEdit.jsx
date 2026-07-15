import {Checkbox, IconButton} from "@mui/material";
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
        <div
            className="group flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 transition-colors h-9"
        >
            {/* Left */}
            <div className="flex items-center gap-2 flex-1 mr-4">
                <Checkbox
                    size="small"
                    checked={job.completed}
                    onChange={() => toggleCheckbox(index)}
                    className="p-0 text-slate-400 checked:text-indigo-600"
                    disabled={true}
                />
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => onEdit(e.target.value)}
                        onBlur={() => save(index)}
                        onKeyDown={(e) => e.key === "Enter" && save(index)}
                        autoFocus
                        onFocus={(e) => e.target.select()}
                        className="w-full text-sm text-slate-700 font-medium bg-transparent focus:outline-none py-0.5"
                    />
            </div>

            <IconButton size="small" onClick={() => save(index)}>
                <CheckIcon fontSize="small" />
            </IconButton>

            <IconButton size="small" onClick={() => cancel(index)}>
                <CloseIcon fontSize="small" />
            </IconButton>
        </div>
    );
};

export default JobEdit;