"use client";

import { useState } from "react";
import Button from "./Button";
import IndovinaNumero from "./IndovinaNumero";

export default function Main() {
  const [buttonClicked, setButtonClicked] = useState(false);
  const [randomNumber, setRandomNumber] = useState(0);

  const numeroMassimo = 100;
  const numeroMinimo = 1;
  const handleButtonClick = () => {
    const newNumber = Math.floor(Math.random() * numeroMassimo) + numeroMinimo;
    setRandomNumber(newNumber);
    setButtonClicked(true);
  };

  if (buttonClicked) {
    return (
      <IndovinaNumero
        randomNumber={randomNumber}
        NumeroMassimo={numeroMassimo}
        NumeroMinimo={numeroMinimo}
      />
    );
  } else {
    return (
      <>
        <main className="flex flex-col my-70 justify-center items-center">
          <h1 className="font-bold text-4xl">Pensa a un numero</h1>
          <div className="flex justify-center items-center my-20 gap-3">
            <div className="h-5 w-5 rounded-full bg-neutral-600 animate-bounce"></div>
            <div className="h-5 w-5 rounded-full bg-neutral-600 animate-bounce [animation-delay:0.2s]"></div>
            <div className="h-5 w-5 rounded-full bg-neutral-600 animate-bounce [animation-delay:0.4s]"></div>
          </div>
          <Button
            buttonClicked={buttonClicked}
            setButtonClicked={handleButtonClick}
          />
        </main>
      </>
    );
  }
}
