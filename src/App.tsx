import { useState } from 'react';
import './App.css'
/* CALCULADORA */
import SumForm from './componentes/SumForm';
import Result from './componentes/Result';
/* BUSCADOR */
import IngrePalabraFrase from './componentes/IngrePalabraFrase';
import Buscador from './componentes/Buscador';


const App: React.FC = () => {
  const [result, setResult] = useState<number>(0);
    const [frase, setFrase] = useState('');
    const [palabra, setPalabra] = useState('');


  return (
    <div style={{ padding: '20px', display: 'flex', alignItems: 'flex-start', gap: '30px' }}>
      <div>
        <h1>CALCULADORA</h1>
        <SumForm onSum={setResult} />
        <Result value={result} />
      </div>
      <div style={{ borderLeft: '2px solid #000', height: '300px' }}>
        <h1>BUSCADOR</h1>
        <IngrePalabraFrase onChangeFrase={setFrase} onChangePalabra={setPalabra} />
        <Buscador frase={frase} palabra={palabra} />
      </div>
    </div>
  );
}

export default App
