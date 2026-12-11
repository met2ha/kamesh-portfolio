import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/responsive.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
