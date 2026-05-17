"use client";

import { useState } from "react";
import Main from "./Main";

export default function Win({ Countup }: { Countup: number }) {
  const [PlayAgain, setPlayAgain] = useState(false);

  if (PlayAgain) {
    return <Main />;
  } else {
    return (
      <main className="flex flex-col my-70 justify-center items-center">
        <h1 className="font-bold text-4xl">Ho vinto!</h1>
        <p className="text-2xl mt-4">Ho indovinato in {Countup} tentativi!</p>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer mt-6"
          onClick={() => setPlayAgain(true)}
        >
          Gioca ancora
        </button>
      </main>
    );
  }
}
