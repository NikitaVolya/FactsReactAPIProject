
import { useEffect, useState } from "react";
import NewFact from "./NewFact";
import FactsContainer from "./FactContainer";

import "./Facts.css"


function FactsPage() {

    const [bgColor, setBGColor] = useState("white");
    const [fontColor, setFontColor] = useState("black");
    const [fontSize, setFontSize] = useState(12);
    const [containerStyle, setContainerStyle] = useState({
        fontSize: fontSize, color: fontColor
    })

    const [facts, setFacts] = useState([]);

    const OnNewFact = (newFact) => {
        setFacts(oldFacts => {
            return [...oldFacts, newFact];
        });
    };

    const OnSubmit = (e) => {
        e.preventDefault();

        document.body.style = `background: ${bgColor}; font-size: ${fontSize}px`;
        setContainerStyle(oldStyle => {return {...oldStyle, color: fontColor}});
    }

    return <>
        
        <div style={containerStyle} className="facts-container">
            <form onSubmit={OnSubmit} className="style-form">
                <label>Background color</label>
                <input 
                type="text" 
                name="bgColor"
                value={bgColor}
                onChange={(e) => setBGColor(e.target.value)}
                placeholder="Background color"/>
                <label>Text color</label>
                <input 
                type="text" 
                name="fontColor"
                value={fontColor}
                onChange={(e) => setFontColor(e.target.value)}
                placeholder="Text color"/>
                <label>Text Size</label>
                <input 
                type="number"
                fontSize={fontSize}
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                placeholder="Text Size"/>
                <button type="submit">Save</button>
            </form>
            <NewFact OnLoad={OnNewFact} fontSize={fontSize}></NewFact>
            <FactsContainer facts={facts} fontSize={fontSize}></FactsContainer>
        </div>
    </>;
}

export default FactsPage;