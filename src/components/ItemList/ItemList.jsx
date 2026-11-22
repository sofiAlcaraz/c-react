import "./ItemList.css";
import { Link } from "react-router-dom";
import Item from "../Item/Item";
import { Grid, Typography } from "@mui/material";

const ItemList = ({ products }) => {
  if (!products) {
    return (
      <Typography
        component="h6"
        variant="h6"
        sx={{
          display: "flex",
          paddingBottom: "3rem",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        No hay Productos
      </Typography>
    );
  }
  return (
    <Grid container spacing={4}>
      {products.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <Link
            to={`/products/${product.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Item {...product} variant="grid" />
          </Link>
        </Grid>
      ))}
    </Grid>
  );
};
export default ItemList;
