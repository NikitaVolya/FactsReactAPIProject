

function FactCard({ fact, fontSize }) {
    return <div className="fact-card" style={{fontSize: `${fontSize}px`}}>
        { fact.fact }
    </div>
}

export default FactCard;