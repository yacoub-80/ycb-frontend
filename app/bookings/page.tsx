import { apiGet } from "../../lib/api";

export default async function BookingsPage() {
  const bookings = await apiGet("/bookings");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Bookings</h1>

      <pre className="bg-gray-900 text-white p-4 rounded-md">
        {JSON.stringify(bookings, null, 2)}
      </pre>
    </div>
  );
}
