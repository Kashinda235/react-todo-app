import { useState } from 'react'
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { MoreVertical, Edit2, Trash2, Plus } from 'lucide-react'; // Or your MUI equivalent icons

export default function CardActionsMenu({ onEdit, onDelete, onAddTask }) {
    // 1. State to track the DOM element anchoring the menu
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    // 2. Open menu handler
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    // 3. Close menu handler
    const handleClose = () => {
        setAnchorEl(null);
    };

    // 4. Action handlers that close the menu and trigger parent callbacks
    const handleAction = (actionCallback) => {
        handleClose();
        if (actionCallback) actionCallback();
    };

    return (
        <div>
            {/* Trigger Button */}
            <IconButton
                size="small"
                aria-label="more actions"
                aria-controls={open ? 'card-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
                <MoreVertical className="w-4 h-4" />
            </IconButton>

            {/* MUI Popover Menu */}
            <Menu
                id="card-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
                // Styling the underlying Popover Paper component using Tailwind
                slotProps={{
                    paper: {
                        className: "shadow-lg border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-[#161920] min-w-[160px] py-1"
                    }
                }}
                // Aligning the menu to drop clean and professional
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                {/* Menu Items */}
                <MenuItem
                    onClick={() => handleAction(onAddTask)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/60 py-2 px-3 text-slate-700 dark:text-slate-300 transition-colors"
                >
                    <ListItemIcon className="min-w-0 mr-2.5 text-slate-400">
                        <Plus className="w-4 h-4" />
                    </ListItemIcon>
                    <ListItemText primary="Add Task" primaryTypographyProps={{ className: 'text-sm font-medium' }} />
                </MenuItem>

                <MenuItem
                    onClick={() => handleAction(onEdit)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/60 py-2 px-3 text-slate-700 dark:text-slate-300 transition-colors"
                >
                    <ListItemIcon className="min-w-0 mr-2.5 text-slate-400">
                        <Edit2 className="w-4 h-4" />
                    </ListItemIcon>
                    <ListItemText primary="Rename List" primaryTypographyProps={{ className: 'text-sm font-medium' }} />
                </MenuItem>

                <MenuItem
                    onClick={() => handleAction(onDelete)}
                    className="hover:bg-red-50 dark:hover:bg-red-500/10 py-2 px-3 text-red-600 dark:text-red-400 transition-colors"
                >
                    <ListItemIcon className="min-w-0 mr-2.5 text-red-500/80 dark:text-red-400/80">
                        <Trash2 className="w-4 h-4" />
                    </ListItemIcon>
                    <ListItemText primary="Delete List" primaryTypographyProps={{ className: 'text-sm font-medium' }} />
                </MenuItem>
            </Menu>
        </div>
    );
}