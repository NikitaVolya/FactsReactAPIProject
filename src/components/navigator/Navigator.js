
import { Link } from 'react-router-dom';
import "./Navigator.css"

function DynamicLink({ to, currentPath })
{
    return <Link 
    to={to} 
    className={currentPath == to ? "disableLink" : "enableLink"}>Facts generator</Link>
}

export default function Navigator({ currentPage }) {
    return <nav className="mainNav">
        <DynamicLink to={"/facts"} currentPath={currentPage}>Facts generator</DynamicLink>
        <DynamicLink to={"/yoda-translator"} currentPath={currentPage}>Yoda translator</DynamicLink>
    </nav>
    
}