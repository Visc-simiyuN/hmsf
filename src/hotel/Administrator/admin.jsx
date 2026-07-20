import { Stack } from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

const Administator = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return <Stack rowGap={3}></Stack>;
};

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return <Stack rowGap={3}></Stack>;
};
const Stock = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return <Stack rowGap={3}></Stack>;
};

const Food = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return <Stack rowGap={3}></Stack>;
};

const Store = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return <Stack rowGap={3}></Stack>;
};

export default Administator;
export { Stock, Store, Food, Layout };
