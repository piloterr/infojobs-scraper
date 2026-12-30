// InfoJobs Job API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node job.mjs

const params = new URLSearchParams({
  "query": "https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b",
});

const response = await fetch(`https://api.piloterr.com/v2/infojobs/job?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
