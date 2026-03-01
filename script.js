// Investment Growth Calculator
function calculateInvestment() {
    const principal = parseFloat(document.getElementById("invAmount").value);
    const rate = parseFloat(document.getElementById("invRate").value) / 100;
    const years = parseFloat(document.getElementById("invYears").value);

    const finalAmount = principal * Math.pow(1 + rate, years);
    document.getElementById("invResult").innerText = 
        `After ${years} years, your investment will grow to $${finalAmount.toFixed(2)}`;
}

// Debt Payoff Calculator
function calculateDebt() {
    let debt = parseFloat(document.getElementById("debtAmount").value);
    const monthlyPayment = parseFloat(document.getElementById("debtPayment").value);
    const monthlyRate = parseFloat(document.getElementById("debtRate").value) / 100;

    let months = 0;
    while (debt > 0 && months < 1000) {  // safety to prevent infinite loop
        debt = debt + debt * monthlyRate - monthlyPayment;
        months++;
    }

    const years = Math.floor(months / 12);
    const remMonths = months % 12;

    document.getElementById("debtResult").innerText = 
        `It will take approximately ${years} years and ${remMonths} months to pay off your debt.`;
}