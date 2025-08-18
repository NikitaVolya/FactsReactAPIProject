
import { Link } from 'react-router-dom';
import "./Navigator.css"

function DynamicLink({ to, currentPath, text })
{
    return <Link 
    to={to} 
    className={currentPath == to ? "disableLink" : "enableLink"}>{text}</Link>
}

export default function Navigator({ currentPage }) {
    return <nav className="mainNav">
        <DynamicLink to={"/facts"} currentPath={currentPage} text="Facts generator"/>
        <DynamicLink to={"/yoda-translator"} currentPath={currentPage} text="Yoda translator"/>
    </nav>
    
}