import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Profile_info from '../src/Profile_info_task/Components/Profile_info.jsx';
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Profile_info />
    </StrictMode>
);