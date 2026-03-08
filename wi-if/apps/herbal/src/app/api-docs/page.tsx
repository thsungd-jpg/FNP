"use client";

import { useState } from "react";

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/ingredients",
    description: "List ingredients with optional filters",
    params: [
      { name: "q", type: "string", description: "Search query (matches name_common, name_scientific)" },
      { name: "category", type: "string", description: "Filter by category (herb, fruit, root, oil, etc.)" },
      { name: "edition", type: "string", description: "Filter by edition (herbal, cosmetology, vitality)" },
      { name: "alkaline_rating", type: "string", description: "Filter by alkaline rating" },
      { name: "page", type: "number", description: "Page number (default: 1)" },
      { name: "per_page", type: "number", description: "Results per page (default: 24, max: 100)" },
    ],
    example: `curl -H "Authorization: Bearer wiif_YOUR_KEY" \\
  "https://wi-if.com/api/v1/ingredients?category=herb&page=1"`,
  },
  {
    method: "GET",
    path: "/api/v1/ingredients/:slug",
    description: "Get a single ingredient by slug",
    params: [{ name: "slug", type: "path", description: "The ingredient slug" }],
    example: `curl -H "Authorization: Bearer wiif_YOUR_KEY" \\
  "https://wi-if.com/api/v1/ingredients/turmeric"`,
  },
  {
    method: "GET",
    path: "/api/v1/pral",
    description: "Query the PRAL foods database",
    params: [
      { name: "q", type: "string", description: "Search food name" },
      { name: "food_group", type: "string", description: "Filter by food group" },
      { name: "sort", type: "string", description: "Sort field (pral_value, food_name)" },
      { name: "order", type: "string", description: "Sort order (asc, desc)" },
      { name: "page", type: "number", description: "Page number" },
      { name: "per_page", type: "number", description: "Results per page" },
    ],
    example: `curl -H "Authorization: Bearer wiif_YOUR_KEY" \\
  "https://wi-if.com/api/v1/pral?food_group=vegetables&sort=pral_value&order=asc"`,
  },
];

export default function ApiDocsPage() {
  const [activeEndpoint, setActiveEndpoint] = useState(0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold tracking-tight">
        wi-if API Documentation
      </h1>
      <p className="mt-2 text-muted-foreground">
        RESTful API access for developers and researchers. Requires a Practitioner
        tier subscription and an API key.
      </p>

      {/* Authentication */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-bold">Authentication</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          All requests require an API key passed via the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">Authorization</code>{" "}
          header.
        </p>
        <div className="mt-3 rounded-lg bg-muted p-4 font-mono text-sm">
          Authorization: Bearer wiif_your_api_key_here
        </div>
      </section>

      {/* Rate Limits */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-bold">Rate Limits</h2>
        <div className="mt-3 overflow-hidden rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Tier</th>
                <th className="px-4 py-2 text-left font-medium">Limit</th>
                <th className="px-4 py-2 text-left font-medium">Window</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-2">Developer</td>
                <td className="px-4 py-2">100 requests</td>
                <td className="px-4 py-2">Per hour</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-2">Researcher</td>
                <td className="px-4 py-2">500 requests</td>
                <td className="px-4 py-2">Per hour</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Rate limit headers are included in every response:{" "}
          <code className="rounded bg-muted px-1 py-0.5">X-RateLimit-Limit</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5">X-RateLimit-Remaining</code>
        </p>
      </section>

      {/* Endpoints */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-bold">Endpoints</h2>
        <div className="mt-4 space-y-6">
          {endpoints.map((ep, i) => (
            <div
              key={i}
              className="rounded-xl border"
            >
              <button
                onClick={() => setActiveEndpoint(activeEndpoint === i ? -1 : i)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left"
              >
                <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
                  {ep.method}
                </span>
                <code className="text-sm font-semibold">{ep.path}</code>
                <span className="ml-auto text-xs text-muted-foreground">
                  {ep.description}
                </span>
              </button>

              {activeEndpoint === i && (
                <div className="border-t px-5 py-4">
                  {/* Parameters */}
                  <h3 className="text-sm font-semibold">Parameters</h3>
                  <div className="mt-2 overflow-hidden rounded-lg border">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="px-3 py-1.5 text-left text-xs font-medium">Name</th>
                          <th className="px-3 py-1.5 text-left text-xs font-medium">Type</th>
                          <th className="px-3 py-1.5 text-left text-xs font-medium">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ep.params.map((p) => (
                          <tr key={p.name} className="border-t">
                            <td className="px-3 py-1.5 font-mono text-xs">{p.name}</td>
                            <td className="px-3 py-1.5 text-xs text-muted-foreground">{p.type}</td>
                            <td className="px-3 py-1.5 text-xs">{p.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Example */}
                  <h3 className="mt-4 text-sm font-semibold">Example</h3>
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs text-green-400">
                    {ep.example}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Response format */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-bold">Response Format</h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs text-green-400">
{`{
  "data": [...],
  "total": 142,
  "page": 1,
  "per_page": 24,
  "has_more": true
}`}
        </pre>
      </section>
    </div>
  );
}
