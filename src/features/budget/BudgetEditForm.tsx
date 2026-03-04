import { useState } from "react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useFinance } from "../../hooks/useFinance";

export function BudgetEditForm() {
  const { state, setBudget } = useFinance();
  const [value, setValue] = useState<string>(
    state.budget != null ? String(state.budget) : ""
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!value.trim()) {
      setBudget(null);
      setError(null);
      return;
    }
    const num = Number.parseFloat(value);
    if (Number.isNaN(num) || num <= 0) {
      setError("Budget must be greater than zero.");
      return;
    }
    setBudget(num);
    setError(null);
  };

  return (
    <div className="space-y-2">
      <Input
        label="Monthly budget"
        type="number"
        min={0}
        step="0.01"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {error && (
        <p className="text-[11px] text-danger-500" role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-end">
        <Button size="sm" onClick={handleSubmit}>
          Save budget
        </Button>
      </div>
    </div>
  );
}

