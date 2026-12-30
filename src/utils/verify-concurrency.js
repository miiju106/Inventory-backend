const fs = require("fs");
fs.mkdirSync("tests/results", { recursive: true });

const BASE_URL = "http://localhost:8000/admin/buy-stock";
    const STOCK_ID = "6b2e36057c6eead2c9c44a07";
    const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjJlMmZmNTQyMDM2YTJlZTY4YWE1NTMiLCJpYXQiOjE3OTgyMTcyOTAsImV4cCI6MTc5ODIyNDQ5MH0.H6ivMk-FXLoBxmDbtxR2Lwqg_dVa5LOUnzaiK1jjMzM";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` };

(async () => {
    // 1. Fire 10 concurrent POST requests
    const burstResults = await Promise.all(
        Array.from({ length: 10 }, (_, i) =>
            fetch(`${BASE_URL}/${STOCK_ID}`, {
                method: "POST",
                headers,
                body: JSON.stringify({ qty: 1 }),
            })
                .then(async (r) => {
                    const text = await r.text();
                    let body;
                    try {
                        body = JSON.parse(text);
                    } catch {
                        body = text;
                    }
                    return { requestIndex: i + 1, status: r.status, body };
                })
                .catch((err) => ({
                    requestIndex: i + 1,
                    status: "NETWORK_ERROR",
                    error: err.message,
                }))
        )
    );

    // 2. Fetch the resulting audit ledger (using 127.0.0.1 instead of localhost)
    const ledgerRes = await fetch(
        `http://localhost:8000/admin/ledger/${STOCK_ID}`,
        { headers }
    );
    const ledgerText = await ledgerRes.text();
    let ledgerData;
    try {
        ledgerData = JSON.parse(ledgerText);
    } catch {
        ledgerData = ledgerText;
    }

    // 3. Save unified proof artifact
    const report = {
        verifiedAt: new Date().toISOString(),
        summary: {
            totalRequests: burstResults.length,
            succeeded200: burstResults.filter((r) => r.status === 200).length,
            rejected409: burstResults.filter((r) => r.status === 409).length,
        },
        burstResults,
        auditLedger: ledgerData,
    };

    fs.writeFileSync(
        "tests/results/concurrency-verification.json",
        JSON.stringify(report, null, 2)
    );
    console.log(
        "Saved tests/results/concurrency-verification.json:",
        report.summary
    );
})();

// const BASE_URL = "http://localhost:8000/admin/buy-stock";
// const STOCK_ID = "6b2e36057c6eead2c9c44a07";
// const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjJlMmZmNTQyMDM2YTJlZTY4YWE1NTMiLCJpYXQiOjE3OTgyMTcyOTAsImV4cCI6MTc5ODIyNDQ5MH0.H6ivMk-FXLoBxmDbtxR2Lwqg_dVa5LOUnzaiK1jjMzM";
// const headers = { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` };