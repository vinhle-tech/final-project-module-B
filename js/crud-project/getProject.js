export async function getProject() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || !user.id) {
    return [];
  }
  const userId = user.id;
  const url = "http://localhost:3000/categories";
  try {
    const res = await fetch(`${url}?userId=${userId}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

