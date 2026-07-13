import {useState} from "react";

const JobEdit = ( { index, value, onEdit, save}) => {
    return (
        <div className="flex gap-2">
            <input
                className="flex-1 border rounded px-2 py-1"
                type="text"
                value={value}
                onChange={(e) => onEdit(e.target.value)}
            />
            <button
                className="bg-green-500 text-white px-3 py-1 rounded"
                onClick={() => save(index)}>Save</button>
        </div>
    )
}

const JobItem = ( { index, job, onEdit, onDelete, toggleCheckbox }) => {
    return (
        <div className="flex justify-between items-center">
            <input
                type="checkbox"
                checked={job.completed}
                onChange={() => toggleCheckbox(index)}
            />
            <span>{job.job}</span>
            <div className="flex gap-2">
                <button
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                    onClick={() => onEdit(index, job)}>E</button>
                <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => onDelete(index)}>D</button>
            </div>
        </div>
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
