import ActionCard from "./ActionCard.jsx";
import AddIcon from "@mui/icons-material/Add";
import {useState, useEffect, useCallback} from "react";
import {ActionContext} from "../only-export-components.jsx";

import { IconButton } from "@mui/material";

const getActions = () => {
    const storedActions = localStorage.getItem("actions");
    return storedActions ? JSON.parse(storedActions) : [];
}

const SummaryCard = ({text, value}) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">{text}</p>
            <h2 className="text-2xl font-bold">
                {value}
            </h2>
        </div>
    );
}

const ActionsList = () => {
    const [actions, setActions] = useState(getActions());

    useEffect(() => {
        localStorage.setItem("actions", JSON.stringify(actions));
    }, [actions])

    const addAction = () => {
        setActions([...actions, {
            pr_key: crypto.randomUUID(),
            action : 'Undefined',
            jobs: [],
            }
        ]);
    }

    const handleActionEdit = (id, value) => {
        setActions((prevActions) =>
        prevActions.map((act, index) => id === index
            ? { ...act, action: value}
            : act
        ));
    }

    const handleActionDelete = (id) => {
        const confirmDelete = window.confirm(`Are you sure you want to delete ${actions[id].action}?`);
        if (confirmDelete) {
            const newActions = actions.filter(
                (act, index) => index !== id
            );
            setActions(newActions);
        }
    }

    const handleJobsChange = useCallback((actionIndex, newJobs) => {
        setActions(prev => {
            const updated = [...prev];
            updated[actionIndex] = {
                ...updated[actionIndex],
                jobs: newJobs
            };
            return updated;
        });
    }, []);

    const actionList = actions.map((act, idx) => {
            return (
                <ActionCard key={act.pr_key} index={idx}/>
            )
        }
    )

    return (
        <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                <SummaryCard text='Total Action' value={actions.length} />
                <SummaryCard text='Total Tasks'
                             value={actions.reduce((acc, a) => acc + a.jobs.length, 0)} />
                <SummaryCard text='Completed'
                             value={actions.reduce(
                                 (acc, a) =>
                                     acc + a.jobs.filter((t) => t.completed).length,
                                 0
                             )} />
                <SummaryCard text='Pending'
                             value={actions.reduce(
                                 (acc, a) =>
                                     acc + a.jobs.filter((t) => !t.completed).length,
                                 0
                             )} />

            </div>

            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    Actions
                    <IconButton
                        onClick={addAction}
                        className="!bg-blue-100 hover:!bg-blue-200"
                        size="small"
                    >
                        <AddIcon />
                    </IconButton>
                </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                <ActionContext.Provider
                    value={{
                        actions,
                        addAction,
                        handleActionEdit,
                        handleActionDelete,
                        handleJobsChange,
                    }}
                >
                    {actionList}
                </ActionContext.Provider>
            </div>
        </div>
    )
}
export default ActionsList
