import { useState } from "react";

export default function AnnualInvestment({
  handleAnnualInvestmentValueOnChange,
  annualInvestment,
}) {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <div className="input=group">
      <label htmlFor="input2">Annual investment</label>
      <input
        type="number"
        id="input2"
        value={annualInvestment}
        onChange={handleAnnualInvestmentValueOnChange}
      />
    </div>
  ) : (
    <div className="input=group">
      <label htmlFor="input2">Annual investment</label>
      <input
        type="number"
        id="input2"
        value={annualInvestment}
        readOnly
        onClick={() => setIsEditing(true)}
      />
    </div>
  );
}
