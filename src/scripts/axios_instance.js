import axios from "axios";

const base_url = "http://127.0.0.1:8000/";

const instance = axios.create({
  baseURL: base_url,
  timeout: 30000,
});

export default instance;

async function createUser(user) {
  await instance
    .post("portal/subscriptions", { ...user })
    .then((resp) => console.log(resp.data));
}

export { createUser };
