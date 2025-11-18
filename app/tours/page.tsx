import { apiGet } from "../../lib/api";

export default async function ToursPage() {
  const tours = await apiGet("/tours");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tours</h1>

      <pre className="bg-gray-900 text-white p-4 rounded-md">
        {JSON.stringify(tours, null, 2)}
      </pre>
    </div>
  );
}
