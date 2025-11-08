import { useState } from "react";
import InitialInvestment from "./NumberFields/Initialinvestment.jsx";
import AnnualInvestment from "./NumberFields/AnnualInvestment.jsx";
import ExpectedReturn from "./NumberFields/ExpectedReturn.jsx";
import Duration from "./NumberFields/Duration.jsx";
import ForecastTable from "./ForecastTable.jsx";

export default function InputFields() {
  const [initialInvestment, setInitialInvestment] = useState("");
  const [annualInvestment, setAnnualInvestment] = useState("");
  const [expectedReturn, setExpectedReturn] = useState("");
  const [duration, setDuration] = useState("");

  function handleInvestmentValueOnChange(event) {
    const value = event.target.value;
    console.log("Initial Investment:", value);
    setInitialInvestment(value);
  }

  function handleAnnualInvestmentValueOnChange(event) {
    const value = event.target.value;
    console.log("Annual Investment:", value);
    setAnnualInvestment(value);
  }

  function handleExpectedReturnValueOnChange(event) {
    const value = event.target.value;
    console.log("Expected Return:", value);
    setExpectedReturn(value);
  }

  function handleDurationValueOnChange(event) {
    const value = event.target.value;
    console.log("Duration:", value);
    setDuration(value);
  }

  // Check if all fields have numeric values greater than 0
  const numericValues = {
    initialInvestment: Number(initialInvestment),
    annualInvestment: Number(annualInvestment),
    expectedReturn: Number(expectedReturn),
    duration: Number(duration),
  };

  const allFieldsFilled =
    numericValues.initialInvestment > 0 &&
    numericValues.annualInvestment > 0 &&
    numericValues.expectedReturn > 0 &&
    numericValues.duration > 0;

  console.log("Numeric values:", numericValues);
  console.log("All fields filled:", allFieldsFilled);

  return (
    <>
      <section id="user-input">
        <div className="input-group">
          <InitialInvestment
            handleInvestmentValueOnChange={handleInvestmentValueOnChange}
            initialInvestment={initialInvestment}
          />
          <AnnualInvestment
            handleAnnualInvestmentValueOnChange={
              handleAnnualInvestmentValueOnChange
            }
            annualInvestment={annualInvestment}
          />
        </div>
        <div className="input-group">
          <ExpectedReturn
            handleExpectedReturnValueOnChange={
              handleExpectedReturnValueOnChange
            }
            expectedReturn={expectedReturn}
          />
          <Duration
            handleDurationValueOnChange={handleDurationValueOnChange}
            duration={duration}
          />
        </div>
      </section>
      {allFieldsFilled && (
        <ForecastTable
          initialInvestment={initialInvestment}
          annualInvestment={annualInvestment}
          expectedReturn={expectedReturn}
          duration={duration}
        />
      )}
    </>
  );
}
