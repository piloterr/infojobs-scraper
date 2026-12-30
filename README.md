<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=infojobs-scraper"><img src="images/banner.png" alt="InfoJobs Scraper API by Piloterr – scrape InfoJobs data as JSON" width="100%"></a>
</p>

# InfoJobs Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr InfoJobs Scraper API** lets you extract public data from InfoJobs as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **InfoJobs Job API** — Read one InfoJobs job offer by URL: title, company, city, salary when shown, contract type and description.
- **InfoJobs Search API** — Search InfoJobs job offers in Spain by keyword: title, company, location, salary, contract, workplace and date, page by page.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [InfoJobs Job API](#infojobs-job-api) | `/v2/infojobs/job` | 100 | Read one InfoJobs job offer by URL |
| [InfoJobs Search API](#infojobs-search-api) | `/v2/infojobs/search` | 100 | Search InfoJobs job offers in Spain by keyword |

## Table of contents

- [How it works](#how-it-works)
- [InfoJobs Job API](#infojobs-job-api)
- [InfoJobs Search API](#infojobs-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## InfoJobs Job API

Read one InfoJobs job offer by URL: title, company, city, salary when shown, contract type and description.

`GET | POST https://api.piloterr.com/v2/infojobs/job` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | URL of an offer on infojobs.net, containing /of-i followed by the offer code. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/infojobs/job",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type InfojobsJob = {
  id?: string;
  url?: string;
  title?: string;
  salary?: number;
  company?: string;
  workday?: string;
  location?: string;
  posted_at?: string;
  workplace?: string;
  company_url?: string;
  description?: string;
  company_logo?: string;
  contract_type?: string;
  salary_display?: string;
};

const params = new URLSearchParams({
  "query": "https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b",
});

const response = await fetch(`https://api.piloterr.com/v2/infojobs/job?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as InfojobsJob;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/infojobs/job
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "4c41bd8d5b4dcd88f1f3265ff2cb7b",
  "url": "https://www.infojobs.net/barcelona/desarrollador/of-i4c41bd8d5b4dcd88f1f3265ff2cb7b",
  "title": "Desarrollador/a",
  "salary": 26000,
  "company": "MAQUINA MOTORS",
  "workday": "Jornada completa",
  "location": "Barcelona",
  "posted_at": "2026-12-23T14:30:05Z",
  "workplace": "Presencial",
  "company_url": "https://www.infojobs.net/maquina-motors/em-i65485655545355776581859007256203201893",
  "description": "Forma parte de Maquina Motors!! ¿ Maquina Motors es una empresa consolidada y en crecimiento, especializada en el mundo de la moto, donde…",
  "company_logo": "https://multimedia2-logos.infojobs.net/image/upload/ae/ae461878-2380-44ea-b458-5bac177149a3",
  "contract_type": "Contrato indefinido",
  "salary_display": "26.000 € - 28.000 € / year"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Offer code. |
| `url` | string | Offer URL. |
| `title` | string | Job title. |
| `salary` | integer | Lower bound of the salary shown, in the offer currency. |
| `company` | string | Company name. |
| `workday` | string | Working hours, such as Jornada completa. |
| `location` | string | City. |
| `posted_at` | string | Publication date, ISO 8601. |
| `workplace` | string | Workplace mode, such as Presencial or Solo teletrabajo. |
| `company_url` | string | Company page URL. |
| `description` | string | Offer text. |
| `company_logo` | string | Company logo URL. |
| `contract_type` | string | Contract type as shown on the site. |
| `salary_display` | string | Salary as text, with range and period. |

## InfoJobs Search API

Search InfoJobs job offers in Spain by keyword: title, company, location, salary, contract, workplace and date, page by page.

`GET | POST https://api.piloterr.com/v2/infojobs/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Keyword, or a www.infojobs.net search URL. From a URL only the keyword and the page number are read. |
| `page` | number | — | Results page, starting at 1. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/infojobs/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "desarrollador",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type InfojobsSearch = {
  results?: {
    id?: string;
    url?: string;
    title?: string;
    salary?: number;
    company?: string;
    workday?: string;
    location?: string;
    posted_at?: string;
    workplace?: string;
    company_url?: string;
    description?: string;
    company_logo?: string;
    contract_type?: string;
    salary_display?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "desarrollador",
});

const response = await fetch(`https://api.piloterr.com/v2/infojobs/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as InfojobsSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/infojobs/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "desarrollador"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "a21775274b408a9615b6775283361d",
      "url": "https://www.infojobs.net/madrid/desarrollador-.net-umbraco/of-ia21775274b408a9615b6775283361d",
      "title": "DESARROLLADOR .NET UMBRACO",
      "salary": 27000,
      "company": "GESEIN",
      "workday": "Jornada completa",
      "location": "Madrid",
      "posted_at": "2026-12-28T16:47:35Z",
      "workplace": "Híbrido",
      "company_url": "https://gesein.ofertas-trabajo.infojobs.net",
      "description": "Desde nuestro equipo de tecnología buscamos incorporar 2 Desarrolladores/as .NET con experiencia en Umbraco para participar en un nuevo p…",
      "company_logo": "https://multimedia2-logos.infojobs.net/image/upload/29/2953e996-3d66-4617-90c1-a500748f0a06",
      "contract_type": "Contrato indefinido",
      "salary_display": "27.000 € / year"
    }
  ],
  "pagination": {
    "next": "https://www.infojobs.net/jobsearch/search-results/list.xhtml?keyword=desarrollador&page=2",
    "page": 1,
    "per_page": 21,
    "total_pages": 9,
    "total_results": 176
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Job offers: id, title, url, company, company_url, company_logo, location, description, contract_type, workday, workplace, posted_at, salary (lower bound as a nu |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].title` | string |  |
| `results[].salary` | integer |  |
| `results[].company` | string |  |
| `results[].workday` | string |  |
| `results[].location` | string |  |
| `results[].posted_at` | string |  |
| `results[].workplace` | string |  |
| `results[].company_url` | string |  |
| `results[].description` | string |  |
| `results[].company_logo` | string |  |
| `results[].contract_type` | string |  |
| `results[].salary_display` | string |  |
| `pagination` | object | page, per_page (offers returned), total_results, total_pages and next (URL of the following page, or null). |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Job | Search |
|---|---|---|
| cURL (Bash) | [`job`](examples/curl/job.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`job`](examples/php/job.php) | [`search`](examples/php/search.php) |
| C# | [`job`](examples/csharp/Job.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`job`](examples/go/job.go) | [`search`](examples/go/search.go) |
| Java | [`job`](examples/java/JobExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`job`](examples/ruby/job.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`job`](examples/nodejs/job.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — InfoJobs plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape InfoJobs?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/infojobs/job` **100**, `/v2/infojobs/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper) for plans.

### What data does the InfoJobs API return?

Each endpoint returns structured JSON: **InfoJobs Job** — `id`, `url`, `title`, `salary`, `company`, `workday`; **InfoJobs Search** — `results[]`, `results[].id`, `results[].url`, `results[].title`, `results[].salary`, `results[].company`.

### How do I paginate InfoJobs results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Agriaffaires Scraper API](https://github.com/piloterr/agriaffaires-scraper)
- [AllKeyShop Scraper API](https://github.com/piloterr/allkeyshop-scraper)
- [Amber Scraper API](https://github.com/piloterr/amberstudent-scraper)
- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Arabam Scraper API](https://github.com/piloterr/arabam-scraper)
- [Artnet Scraper API](https://github.com/piloterr/artnet-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=infojobs-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=infojobs-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=infojobs-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>InfoJobs is a trademark of its respective owner. This repository is not affiliated with or endorsed by InfoJobs. Examples are released under the MIT license.</sub>
