// app/RefiQuoteApp.jsx
"use client";
import React, { useState } from "react";

export default function RefiQuoteApp() {
  const [formData, setFormData] = useState({
    propertyValue: "",
    loanBalance: "",
    cashOut: "",
    creditScore: "",
    term: 30,
    taxes: "",
    insurance: "",
    rate: 5.75,
  });

  const [quote, setQuote] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateQuote = async () => {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setQuote(data);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Refinance Quote Form</h2>
      <input
        placeholder="Property Value"
        name="propertyValue"
        onChange={handleChange}
      />
      <input
        placeholder="Current Loan Balance"
        name="loanBalance"
        onChange={handleChange}
      />
      <input
        placeholder="Cash Out Amount"
        name="cashOut"
        onChange={handleChange}
      />
      <input
        placeholder="Credit Score"
        name="creditScore"
        onChange={handleChange}
      />
      <input
        placeholder="Loan Term (Years)"
        name="term"
        onChange={handleChange}
        defaultValue={30}
      />
      <input
        placeholder="Monthly Taxes ($)"
        name="taxes"
        onChange={handleChange}
      />
      <input
        placeholder="Annual Insurance ($)"
        name="insurance"
        onChange={handleChange}
      />
      <input
        placeholder="Interest Rate (%)"
        name="rate"
        onChange={handleChange}
        defaultValue={5.75}
      />
      <button onClick={calculateQuote}>Generate Quote</button>

      {quote && (
        <div>
          <h2 className="text-xl font-bold">Quote Results</h2>
          <p>Total Loan Amount: ${quote.totalLoanAmount.toLocaleString()}</p>
          <p>LTV: {(quote.ltv * 100).toFixed(2)}%</p>
          <p>Monthly Payment: ${quote.totalPayment.toFixed(2)}</p>
          <p>APR: {(quote.apr * 100).toFixed(3)}%</p>
          <p>QM Safe Harbor: {quote.qm ? "✅ Yes" : "❌ No"}</p>
        </div>
      )}
    </div>
  );
}
