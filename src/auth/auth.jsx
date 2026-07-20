import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { updateCurrentUser } from "../redux/commons";
import {
  persistStoreUser,
  reconcileUser,
  userIsAvailable,
} from "../globalComponents/functools";

export default function Auth() {
  const { current_user } = useSelector((state) => state.commons);
  const location = useLocation();

  const is_present = Boolean(current_user);
  useEffect(() => {
    if (is_present) {
      const persisted = reconcileUser();
    }
  }, []);

  if (is_present) {
    return <Outlet />;
  } else {
    return <Navigate to={"/login"} state={{ from: location }} replace />;
  }
}
