export default {
  async fetch(request) {
    // Headers sent with every reply (includes CORS = rule 3)
    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    };

    // Browsers sometimes send a "preflight" OPTIONS check first
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    // Read ?nums=4,9,15,2 from the address
    const url = new URL(request.url);
    const raw = url.searchParams.get("nums") || "";

    const nums = raw
      .split(",")                       // "4,9,15,2" -> ["4","9","15","2"]
      .map((s) => s.trim())
      .filter((s) => s !== "")
      .map(Number)                      // text -> numbers
      .filter((n) => !Number.isNaN(n)); // drop anything that isn't a number

    if (nums.length === 0) {
      return new Response(JSON.stringify({ error: "Provide ?nums=1,2,3" }), {
        status: 400,
        headers,
      });
    }

    // range = largest - smallest, rounded DOWN to a whole number
    const range = Math.floor(Math.max(...nums) - Math.min(...nums));

    // Reply with HTTP 200 directly (no redirect = rule 4)
    return new Response(JSON.stringify({ code: "TDS-BF777B", range }), {
      status: 200,
      headers,
    });
  },
};
