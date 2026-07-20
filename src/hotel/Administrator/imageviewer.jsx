import { Masonry } from "@mui/lab";
import {
  Box,
  Grid,
  ImageList,
  ImageListItem,
  ListItemButton,
} from "@mui/material";

const images = [
  "apple",
  "baked beans",
  "baked_bean",
  "bananas",
  "bean stew",
  "black_currant_can",
  "black_currant_glass",
  "black_currant_plastic",
  "coke_glass",
  "coke_can",
  "coke_plastic",
  "fanta_plastic",
  "fanta_glass",
  "fanta_can",
  "sprite_glass",
  "sprite_plastic",
  "sprite_can",
  "boiled_banana",
  "boiled_beef",
  "boiled_corn",
  "boiled_mutton",
  "broccoli",
  "brown_chapati",
  "brown_ugali",
  "cabbage",
  "cappuccino",
  "cassava_ugali",
  "cassava",
  "chapati",
  "collard",
  "dasani",
  "espresso",
  "fresh juice",
  "fried mutton",
  "fried_beef",
  "fried_egg",
  "green_tea",
  "kamande",
  "kebab",
  "keringet",
  "krest_can",
  "krest_glass",
  "krest_plastic",
  "mandazi",
  "mango",
  "milk_tea",
  "omlet",
  "omlets",
  "orange",
  "pilau",
  "pineapple",
  "pork",
  "potatoes",
  "potatoes2",
  "rice",
  "roasted_beef",
  "roasted_corn",
  "samosa",
  "sausage",
  "smokie_s",
  "smokie",
  "spinach_leaf",
  "spinach",
  "sweet_potatoe",
  "ugali",
];

const ImageSelector = ({ values }) => {
  const { setImage, handleClose } = values;
  const handleImageClick = (img) => {
    setImage(`assets/${img}.webp`);
    handleClose();
  };
  return (
    <Grid container columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 15 }}>
      {images.map((img) => {
        return (
          <Grid item key={img} xs={3} on>
            <ListItemButton
              style={{
                padding: 0,
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
              onClick={() => handleImageClick(img)}
            >
              <ImageListItem>
                <img src={`/assets/${img}.webp`} height={200} width={200} />
              </ImageListItem>
            </ListItemButton>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default ImageSelector;
