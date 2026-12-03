// Same "get employees" request, written with the built-in Fetch API.
// This file is only for learning/comparison. The app itself uses Axios.

export const getEmployeesWithFetch = async (signal) => {
  const url = `${import.meta.env.VITE_API_BASE_URL}/employees`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`,
    },
    signal,
  });

  // Unlike Axios, fetch does NOT throw on 404/500. We must check manually.
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json(); // fetch needs a manual JSON conversion
};
