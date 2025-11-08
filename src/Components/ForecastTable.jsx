export default function ForecastTable({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const annualData = [];
  let currentInvestment = Number(initialInvestment);
  let totalInterest = 0;

  for (let i = 0; i < Number(duration); i++) {
    const yearlyInterest = currentInvestment * (Number(expectedReturn) / 100);
    totalInterest += yearlyInterest;
    currentInvestment += yearlyInterest + Number(annualInvestment);

    annualData.push({
      year: i + 1,
      investmentValue: currentInvestment,
      yearlyInterest: yearlyInterest,
      totalInterest: totalInterest,
      investedCapital:
        Number(initialInvestment) + Number(annualInvestment) * (i + 1),
    });
  }

  return (
    <table>
      <thead id="result">
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody id="result">
        {annualData.map((data) => (
          <tr key={data.year}>
            <td>{data.year}</td>
            <td>${data.investmentValue.toFixed(2)}</td>
            <td>${data.yearlyInterest.toFixed(2)}</td>
            <td>${data.totalInterest.toFixed(2)}</td>
            <td>${data.investedCapital.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
