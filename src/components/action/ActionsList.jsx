import ActionCard from "./ActionCard.jsx";
import {useState, useEffect, useCallback} from "react";
import {ActionContext} from "../only-export-components.jsx";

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
            action : 'Undefined',
            jobs: [],
            }
        ]);
    }

    const handleEdit = (id, value) => {
        setActions((prevActions) =>
        prevActions.map((act, index) => id === index
            ? { ...act, action: value}
            : act
        ));
    }

    const handleDelete = (id) => {
        const newActions = actions.filter(
            (act, index) => index !== id
        );
        setActions(newActions);
    }

    const handleJobsChange = useCallback((actionIndex, newJobs) => {
        const updated = [...actions];
        updated[actionIndex].jobs = newJobs;
        setActions(updated);
    }, [actions])

    const actionList = actions.map((act, idx) => (
            <ActionCard key={idx} index={idx} />
        )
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

            <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">

                <ActionContext.Provider value={ {
                    actions,
                    addAction,
                    handleEdit,
                    handleDelete,
                    handleJobsChange,
                } }>
                    {actionList}

                </ActionContext.Provider>
            </div>
        </div>
    )
}
export default ActionsList
