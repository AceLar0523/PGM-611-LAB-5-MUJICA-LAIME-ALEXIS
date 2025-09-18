import React from 'react';

export interface BuscadorProps {
  frase: string;
  palabra: string;

}

const Buscador: React.FC<BuscadorProps> = ({ frase, palabra }) => {
  let resultado = '';
  let posiciones: number[] = [];
  if (palabra && frase) {
    const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
    let match;
    while ((match = regex.exec(frase)) !== null) {
      posiciones.push(match.index + 1);
    }
    if (posiciones.length > 0) {
      resultado = `La palabra existe en la frase. Posiciones: ${posiciones.join(', ')}`;
    } else {
      resultado = 'La palabra NO existe en la frase.';
    }
  }
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginLeft: '20px' }}>
      {resultado && <h2>{resultado}</h2>}
    </div>
  );
};

export default Buscador;
