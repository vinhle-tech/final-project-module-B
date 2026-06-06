export const urlTask = "http://localhost:3000/tasks";
export async function getTasks() {
  try {
    const res = await fetch(urlTask);
    const data = await res.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}
