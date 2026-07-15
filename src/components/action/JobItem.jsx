import {
    Typography,
    IconButton,
    Checkbox,
    Box,
} from "@mui/material";
import {Edit2, Trash2} from "lucide-react";

const JobItem = ( { index, job, onEdit, onDelete, toggleCheckbox }) => {
    return (
        <div className="group flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
        >
            {/* Left */}
            <div className="flex items-center gap-2">
                <Checkbox
                    size="small"
                    checked={job.completed}
                    onChange={() => toggleCheckbox(index)}
                    className="p-0 text-slate-400 checked:text-indigo-600"
                />
                <span
                    onClick={() => onEdit(index, job)}
                    className={`text-sm ${job.completed ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                        {job.job || "Untitled task"}
                </span>
            </div>

            {/* Right */}
            {/* Show actions only on hover to reduce clutter */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <IconButton onClick={() => onEdit(index, job)}
                            size="small"
                            className="text-slate-400 hover:text-indigo-600">
                    <Edit2 className="w-3.5 h-3.5" />
                </IconButton>
                <IconButton onClick={() => onDelete(index)}
                            size="small"
                            className="text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-3.5 h-3.5" />
                </IconButton>
            </div>

        </div>
    )
}

export default JobItem;