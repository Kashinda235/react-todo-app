import {useState} from "react";
import JobEdit from "./JobEdit";
import JobItem from "./JobItem";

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

    const handleCancelEdit = () => {
        setEditIndex(null);
        setEditValue("");
    }

    return (
        <div className="job-list">
            <div className="space-y-1">
            {jobList.map((job, index) => (
                <div key={index}>
                    {editIndex === index
                        ? <JobEdit index={index}
                                   job={job}
                                   toggleCheckbox={onToggle}
                                   value={editValue}
                                   onEdit={setEditValue}
                                   save={handleSave}
                                   cancel={handleCancelEdit}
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
        </div>
    );
}
export default JobsList
