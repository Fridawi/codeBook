export async function loginUser(authDetail) {
  const response = await fetch(`${process.env.REACT_APP_HOST}/api/Auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authDetail),
  });

  if (!response.ok) {
    const error = new Error(response.statusText);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  return data;
}

export async function registerUser(authDetail) {
  const response = await fetch(
    `${process.env.REACT_APP_HOST}/api/Auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(authDetail),
    }
  );
  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const data = await response.json();
  return data;
}
