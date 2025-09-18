import React from 'react';

export interface IngrePalabraFraseProps {
  onChangeFrase: (frase: string) => void;
  onChangePalabra: (palabra: string) => void;
}

const IngrePalabraFrase: React.FC<IngrePalabraFraseProps> = ({ onChangeFrase, onChangePalabra }) => {
  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <input
        type="text"
        placeholder="Frase"
        onChange={e => onChangeFrase(e.target.value)}
        style={{ width: '200px' }}
      />
      <input
        type="text"
        placeholder="Palabra"
        onChange={e => onChangePalabra(e.target.value)}
        style={{ width: '120px' }}
      />
    </div>
  );
};

export default IngrePalabraFrase;
