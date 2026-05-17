"use client";

interface ButtonProps {
  buttonClicked: boolean;
  setButtonClicked: (value: boolean) => void;
}

export default function Button({ buttonClicked, setButtonClicked }: ButtonProps) {
  return (
    <div
      className="flex w-30 h-10 items-center justify-center rounded-2xl font-bold bg-green-600 cursor-pointer"
      onClick={() => setButtonClicked(!buttonClicked)}
    >
      🎊 fatto!
    </div>
  );
}
