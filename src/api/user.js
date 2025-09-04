import axios from "axios";
const apiurl = import.meta.env.VITE_API_URL;

export async function agentfetch() {
  const token = localStorage.getItem("token");
  try {
    const res = await axios.get(`${apiurl}/user/agent`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res;
  } catch (err) {
    throw new Error("ERROR", err);
  }
}

export async function getagent(id) {
  const token = localStorage.getItem("token");
  try {
    const res = await axios.get(`${apiurl}/user/agent/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res;
  } catch (err) {
    throw new Error("ERROR", err);
  }
}

export async function updateagent(id, username, name, password) {
  const token = localStorage.getItem("token");
  try {
    const res = await axios.patch(
      `${apiurl}/user/agent-update?id=${id}`,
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
