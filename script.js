document.getElementById("fraudForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let time = document.getElementById("time").value;
    let accountAge = parseInt(document.getElementById("accountAge").value);
    let transactionsToday = parseInt(document.getElementById("transactionsToday").value);
    let device = document.getElementById("device").value;
    let international = document.getElementById("international").value;

    let fraudScore = 0;

    // High amount
    if (amount > 50000) fraudScore += 25;

    // Late night transaction (12 AM – 5 AM)
    let hour = parseInt(time.split(":")[0]);
    if (hour >= 0 && hour <= 5) fraudScore += 20;

    // New account
    if (accountAge < 6) fraudScore += 20;

    // Too many transactions
    if (transactionsToday > 8) fraudScore += 15;

    // Unknown device
    if (device === "unknown") fraudScore += 15;

    // International
    if (international === "yes") fraudScore += 25;

    // ATM large withdrawal
    if (type === "atm" && amount > 30000) fraudScore += 10;

    let result = document.getElementById("result");
    let riskBar = document.getElementById("riskBar");

    riskBar.style.width = fraudScore + "%";

    if (fraudScore >= 60) {
        result.innerHTML = "🚨 HIGH FRAUD RISK (" + fraudScore + "%)";
        result.style.color = "red";
        riskBar.style.background = "red";
    }
    else if (fraudScore >= 30) {
        result.innerHTML = "⚠ SUSPICIOUS TRANSACTION (" + fraudScore + "%)";
        result.style.color = "orange";
        riskBar.style.background = "orange";
    }
    else {
        result.innerHTML = "✅ SAFE TRANSACTION (" + fraudScore + "%)";
        result.style.color = "green";
        riskBar.style.background = "green";
    }
});
