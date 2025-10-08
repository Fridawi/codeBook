function getSession() {
  const cbid = localStorage.getItem("cbid");
  const token = localStorage.getItem("token");
  return { cbid, token };
}

export async function getUser(id, token) {
  const response = await fetch(`${process.env.REACT_APP_HOST}/api/User/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const data = await response.json();
  return data;
}

export async function getUserOrders() {
  const { cbid, token } = getSession();
  try {
    const response = await fetch(
      `${process.env.REACT_APP_HOST}/api/Order/user/${cbid}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 404) {
      return { orders: [] };
    }

    if (!response.ok) {
      console.warn("Unexpected error:", response.statusText);
      return { orders: [] };
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.warn("Network error:", err);
    return { orders: [] };
  }
}

export async function createOrder(orderData) {
  const { token } = getSession();

  const response = await fetch(`${process.env.REACT_APP_HOST}/api/Order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  if (!response.ok) {
    const error = new Error(response.statusText);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  return data;
}
