import { useState } from "react";

export default function InitialInvestment({
  handleInvestmentValueOnChange,
  initialInvestment,
}) {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <div className="input=group">
      <label htmlFor="input1">Initial investment</label>
      <input
        type="number"
        id="input1"
        value={initialInvestment}
        onChange={handleInvestmentValueOnChange}
      />
    </div>
  ) : (
    <div className="input=group">
      <label htmlFor="input1">Initial investment</label>
      <input
        type="number"
        id="input1"
        value={initialInvestment}
        readOnly
        onClick={() => setIsEditing(true)}
      />
    </div>
  );
}
