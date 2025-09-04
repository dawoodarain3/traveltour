import axios from "axios";
const apiurl = import.meta.env.VITE_API_URL;

export async function loginfunction(username, password) {
  try {
    const res = await axios.post(`${apiurl}/auth/login`, {
      username,
      password,
    });
    return res;
  } catch (err) {
    throw new Error("ERROR", err);
  }
}

export async function signupfunction(username, name, password) {
    const token = localStorage.getItem("token");
  try {
    const res = await axios.post(
      `${apiurl}/auth/signup`,
      {
        username,
        name,
        password,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res;
  } catch (err) {
    throw new Error("ERROR", err);
  }
}
