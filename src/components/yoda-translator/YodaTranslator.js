
import { useState } from "react";
import Navigator from "../navigator/Navigator";
import "./YodaTranslator.css";


export default function YodaTranslator() {

    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    const loadTranslate = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError(null);
        setResult(null);

        const ctrl = new AbortController();

        try {
            let text = message.replace(" ", "%20")
            const res = await fetch(`https://api.funtranslations.com/translate/yoda.json?text=${text}`, { signal: ctrl.signal });
            if (!res.ok) {
                throw new Error("Faild to fetch");
            }

            const data = await res.json();
            setResult(data.contents.translated);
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
        <Navigator currentPage="/yoda-translator"/>
        <div className="translator">
            <img
            src="https://lumiere-a.akamaihd.net/v1/images/Yoda-Retina_2a7ecc26.jpeg?region=0%2C0%2C1536%2C864" 
            alt="Yoda"
            title="Yoda image"
            className="yoda-image"/>

            <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Text"/>

            <button onClick={loadTranslate}>Translate</button>

            {loading && <p>Translating...</p>}
            {error && <p className="error">Error: {error}</p>}

            <textarea
            value={result}
            readOnly={true}
            placeholder="Translate"/>
        </div>
        </>
}