import { useState } from "react";

export default function Duration({ handleDurationValueOnChange, duration }) {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <div className="input=group">
      <label htmlFor="input4">Duration</label>
      <input
        type="number"
        id="input4"
        value={duration}
        onChange={handleDurationValueOnChange}
      />
    </div>
  ) : (
    <div className="input=group">
      <label htmlFor="input4">Duration</label>
      <input
        type="number"
        id="input4"
        value={duration}
        readOnly
        onClick={() => setIsEditing(true)}
      />
    </div>
  );
}
