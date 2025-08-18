import FactCard from "./FactCard";


function FactsContainer({ facts, fontSize }) {

    let rows = [];

    for (let i = 0; i < facts.length - 1; i++) {
        rows.push(<FactCard fact={facts[i]} key={i} fontSize={fontSize}></FactCard>)
    }

    return <>
        { rows }
    </>
}

export default FactsContainer;