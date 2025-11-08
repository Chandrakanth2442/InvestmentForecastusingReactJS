import { useState } from "react";

export default function ExpectedReturn({
  handleExpectedReturnValueOnChange,
  expectedReturn,
}) {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <div className="input=group">
      <label htmlFor="input3">Expected Return</label>
      <input
        type="number"
        id="input3"
        value={expectedReturn}
        onChange={handleExpectedReturnValueOnChange}
      />
    </div>
  ) : (
    <div className="input=group">
      <label htmlFor="input3">Expected Return</label>
      <input
        type="number"
        id="input3"
        value={expectedReturn}
        readOnly
        onClick={() => setIsEditing(true)}
      />
    </div>
  );
}
