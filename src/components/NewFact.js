import { useState, useRef } from "react";
import FactCard from "./FactCard";


function NewFact({ OnLoad, fontSize }) {

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    const loadFact = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError(null);
        setResult(null);

        const ctrl = new AbortController();

        try {
            const res = await fetch("https://catfact.ninja/fact", { signal: ctrl.signal });

            if (!res.ok) {
                throw new Error("Faild to fetch");
            }

            const data = await res.json();
            setResult(data);
            OnLoad(data);
        } catch(err) {
            if (err.name != "AbortError") {
                console.log(ErrorEvent);
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };
    
    return <>
        <form onSubmit={loadFact} style={{width: "100vw", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
            <button className="load-more-btn " type="submit">
                { loading ? <p>Loading...</p> : <p>Get new fact</p> }
            </button>
            { error && <p style={{color: "crimson"}}>Error: {error}</p> }
        </form>
        { result && <FactCard fact={result} fontSize={fontSize}></FactCard> }
    </>
}


export default NewFact;