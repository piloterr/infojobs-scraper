#!/usr/bin/env bash
# InfoJobs Job API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./job.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/infojobs/job" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b
