import ActionCard from "./ActionCard.jsx";
import {useState, useEffect, useCallback} from "react";
import {ActionContext} from "../only-export-components.jsx";

import { Grid } from "@mui/material";

const getActions = () => {
    const storedActions = localStorage.getItem("actions");
    return storedActions ? JSON.parse(storedActions) : [];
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
            <div className="p-6">
                <h2 className="text-left p-6">Actions
                    <button
                        className='button-icon'
                        onClick={addAction}
                    > + </button>
                </h2>
            </div>

            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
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
            </Grid>
        </div>
    )
}
export default ActionsList
