import { useSelector } from "react-redux";
import { store } from "../redux/store";
import { updateCurrentDomain, updateCurrentUser } from "../redux/commons";

export const getFullUrl = (rel_url) => {
  const sub_domain = store.getState().commons.currentDomain;
  return `http://tenant1.localhost:8000/media/${rel_url}`;
};

export function persistStoreUser() {
  const user = store.getState().commons.current_user;
  if (user != null) {
    window.localStorage.setItem("user", JSON.stringify(user));
    return true;
  } else {
    return false;
  }
}

export function persistUser(user) {
  if (user != null) {
    window.localStorage.setItem("user", JSON.stringify(user));
    return true;
  } else {
    return false;
  }
}

export function reconcileUser() {
  const raw_user = window.localStorage.getItem("user");
  const store_user = store.getState().commons.current_user;
  const user = JSON.parse(raw_user);
  if (user != null) {
    store.dispatch(updateCurrentUser(user));
    return true;
  } else if (store_user != null) {
    window.localStorage.setItem("user", JSON.stringify(user));
    return true;
  }
  return false;
}

export function userIsAvailable() {
  const raw_user = window.localStorage.getItem("user");
  const store_user = store.getState().commons.current_user;
  const user = JSON.parse(raw_user);
  if (user != null || store_user != null) {
    return true;
  } else {
    return false;
  }
}

export const setDomain = (domain) => {
  store.dispatch(updateCurrentDomain(domain));
};
