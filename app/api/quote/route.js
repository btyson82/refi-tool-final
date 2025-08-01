// app/api/quote/route.js
export async function POST(request) {
  const body = await request.json();

  const {
    propertyValue,
    loanBalance,
    cashOut,
    creditScore,
    term,
    taxes,
    insurance,
    rate,
  } = body;

  const totalLoanAmount =
    parseFloat(loanBalance || 0) + parseFloat(cashOut || 0);
  const ltv = totalLoanAmount / parseFloat(propertyValue || 1);

  const principalAndInterest = totalLoanAmount *
    ((parseFloat(rate) / 100) / 12) /
    (1 - Math.pow(1 + (parseFloat(rate) / 100) / 12, -parseInt(term) * 12));

  const monthlyTaxes = parseFloat(taxes || 0);
  const monthlyInsurance = parseFloat(insurance || 0) / 12;
  const totalPayment = principalAndInterest + monthlyTaxes + monthlyInsurance;

  const apr = (parseFloat(rate) / 100) + 0.00075;

  const APOR = 0.072; // Replace with dynamic APOR if needed
  const qm = apr <= APOR + 0.015;

  return new Response(
    JSON.stringify({
      totalLoanAmount,
      ltv,
      totalPayment,
      apr,
      qm,
      id: Date.now(),
    }),
    { status: 200 }
  );
}
