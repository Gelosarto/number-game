"use client";

import { useState } from "react";
import Win from "./Win";

export default function IndovinaNumero({
  randomNumber,
  NumeroMassimo,
  NumeroMinimo,
}: {
  randomNumber: number;
  NumeroMassimo: number;
  NumeroMinimo: number;
}) {
  const [currentMax, setCurrentMax] = useState<number>(NumeroMassimo);
  const [currentMin, setCurrentMin] = useState<number>(NumeroMinimo);
  const [currentGuess, setCurrentGuess] = useState<number>(randomNumber);
  const [countup, setCountup] = useState<number>(0);
  const [hasWon, setHasWon] = useState<boolean>(false);

  const aggiornaRandomNumber = (nuovoMin: number, nuovoMax: number) => {
    const range = nuovoMax - nuovoMin + 1;
    const prossimoTentativo = Math.floor(Math.random() * range) + nuovoMin;
    setCurrentGuess(prossimoTentativo);
    setCountup(countup + 1);
  };

  if (hasWon) {
    return <Win Countup={countup} />;
  } else {
    return (
      <main className="flex flex-col my-70 justify-center items-center">
        <h1 className="font-bold text-4xl">
          Hai pensato al numero {currentGuess}?
        </h1>
        <div className="flex justify-center items-center my-20 gap-3">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={() => {
              const nuovoMax = currentGuess - 1;
              setCurrentMax(nuovoMax);
              aggiornaRandomNumber(currentMin, nuovoMax);
            }}
          >
            🔽
          </button>

          <button
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={() => setHasWon(true)}
          >
            ✅
          </button>
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={() => {
              const nuovoMin = currentGuess + 1;
              setCurrentMin(nuovoMin);
              aggiornaRandomNumber(nuovoMin, currentMax);
            }}
          >
            🔼
          </button>
        </div>
      </main>
    );
  }
}
