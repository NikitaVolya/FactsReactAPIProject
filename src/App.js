import './App.css';
import FactsPage from './components/facts/FactsPage';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import YodaTranslator from './components/yoda-translator/YodaTranslator';

function App() {
  return <>
    <Router>
      <Routes>
        <Route
          path="/facts"
          element={<FactsPage />}
        />
        <Route
          path='/yoda-translator'
          element={<YodaTranslator/>}
        />
        
      </Routes>
    </Router>
  </>;
}

export default App;
