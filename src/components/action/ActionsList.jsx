import ActionCard from "./ActionCard.jsx";
import AddIcon from "@mui/icons-material/Add";
import { Plus } from 'lucide-react';
import {useState, useEffect, useCallback} from "react";
import {ActionContext} from "../only-export-components.jsx";

import {IconButton, Typography} from "@mui/material";

const getActions = () => {
    const storedActions = localStorage.getItem("actions");
    return storedActions ? JSON.parse(storedActions) : [];
}

const SummaryCard = ({text, value}) => {
    return (
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
            <Typography variant="caption" className="font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                {text}
            </Typography>
            <Typography variant="h4" className="font-extrabold text-slate-900">
                {value}
            </Typography>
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
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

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

            {/* Action Header */}
            <div className="flex items-center gap-3 mb-6">
                <Typography variant="h5" className="font-bold text-slate-900">
                    Actions
                </Typography>
                <button onClick={addAction} className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors">
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            {/* Focus Area Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
