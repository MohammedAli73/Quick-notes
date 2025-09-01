import { createRoot } from 'react-dom/client';
import {StrictMode} from 'react';
import './index.css';
import CntxProvider from './hooks/use-notes';
import App from './App';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <CntxProvider>
            <App />
        </CntxProvider>
    </StrictMode> 
);


