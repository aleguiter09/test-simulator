import { useQuestionStore } from "@/store/useQuestionStore";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function MultipleChoice() {
  const { options, setOptions } = useQuestionStore();

  const addOption = () => {
    const label = String.fromCharCode(65 + options.length);
    setOptions([...options, { id: label, label, is_correct: false }]);
  };

  return (
    <>
      {options.map((opt, idx) => (
        <div key={opt.id} className="flex items-center gap-2">
          <Input
            className="flex-1 bg-white"
            value={opt.label}
            onChange={(e) => {
              const newOpts = [...options];
              newOpts[idx].label = e.target.value;
              setOptions(newOpts);
            }}
          />

          <input
            name="is_correct"
            type="checkbox"
            checked={opt.is_correct}
            onChange={(e) => {
              if (e.target.checked) {
                const newOpts = [...options];
                newOpts[idx].is_correct = true;
                setOptions(newOpts);
              } else {
                const newOpts = [...options];
                newOpts[idx].is_correct = false;
                setOptions(newOpts);
              }
            }}
          />
        </div>
      ))}

      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={addOption}>
          + Agregar opción
        </Button>
      </div>
    </>
  );
}
