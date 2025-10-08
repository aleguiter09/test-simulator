import { useState } from "react";

export function TrueFalse() {
  const [correct, setCorrect] = useState(false);

  return (
    <div className="flex">
      <div className="flex flex-1 items-center gap-2">
        <label htmlFor="true"> Verdadero</label>
        <input
          id="true"
          type="checkbox"
          checked={correct}
          onChange={(e) => {
            if (e.target.checked) {
              setCorrect(true);
            } else {
              setCorrect(false);
            }
          }}
        />
      </div>

      <div className="flex flex-1 items-center gap-2">
        <label htmlFor="false">Falso</label>
        <input
          id="false"
          type="checkbox"
          checked={correct === false}
          onChange={(e) => {
            if (e.target.checked) {
              setCorrect(false);
            } else {
              setCorrect(true);
            }
          }}
        />
      </div>
    </div>
  );
}
