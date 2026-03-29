export default async function SupabaseTestPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  let output: unknown;

  try {
    const response = await fetch(`${url}/rest/v1/products?select=id,name,slug,price,currency`, {
      headers: {
        apikey: key ?? "",
        Authorization: `Bearer ${key ?? ""}`,
      },
      cache: "no-store",
    });

    const data = await response.json();

    output = {
      url,
      ok: response.ok,
      status: response.status,
      data,
    };
  } catch (error) {
    output = {
      url,
      error: String(error),
    };
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] p-10 text-neutral-900">
      <h1 className="text-2xl font-semibold">Supabase test directo</h1>
      <pre className="mt-6 whitespace-pre-wrap rounded bg-white p-4 text-sm">
        {JSON.stringify(output, null, 2)}
      </pre>
    </main>
  );
}