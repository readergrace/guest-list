const BASE_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/Richmond-2608";

export async function fetchGuests() {
  const res = await fetch(`${BASE_URL}/guests`);
  if (!res.ok) throw new Error("Failed to fetch guests");
  const json = await res.json();
  return json.data;
}

export async function fetchGuestById(id) {
  const res = await fetch(`${BASE_URL}/guests/${id}`);
  if (!res.ok) throw new Error("Failed to fetch guest");
  const json = await res.json();
  return json.data;
}
