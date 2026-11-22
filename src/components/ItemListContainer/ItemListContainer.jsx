import "./ItemListContainer.css";
import { useEffect, useState } from "react";
import ItemList from "../ItemList/ItemList";
import { getByCategory } from "../../services/productsService";
import { useParams } from "react-router-dom";
import ContentFilterContainer from "../ContentFilterContainer/ContentFilterContainer";
import { Box, Typography } from "@mui/material";

const ItemListContainer = () => {
  const { category } = useParams();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState(null);

  useEffect(() => {
    getByCategory(category)
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, [category]);
  if (loading) return <p>Cargando...</p>;
  if (error) return <p>No se encontraron productos</p>;

  return (
    <Box component={"section"} sx={{ width: "100%" }}>
      <ContentFilterContainer />
      <Typography
        variant="h2"
        component="h2"
        sx={{
          display: "flex",
          paddingBottom: "3rem",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Productos
      </Typography>
      <ItemList products={products} />
    </Box>
  );
};
export default ItemListContainer;
