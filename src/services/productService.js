export async function getProductList(searchTerm = "") {
  let url = `${process.env.REACT_APP_HOST}/api/Product`;
  if (searchTerm) {
    url += `?nameLike=${searchTerm}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    const error = new Error(response.statusText);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();

  return data;
}

export async function getFeaturedProducts() {
  const response = await fetch(
    `${process.env.REACT_APP_HOST}/api/Product/featuredProducts`
  );
  if (!response.ok) {
    const error = new Error(response.statusText);
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  return data;
}

export async function getProductById(id) {
  const response = await fetch(
    `${process.env.REACT_APP_HOST}/api/Product/${id}`
  );
  if (!response.ok) {
    const error = new Error(response.statusText);
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  return data;
}
