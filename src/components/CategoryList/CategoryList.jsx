import { NavLink } from "react-router-dom";
import { Box, Button, Stack, Typography } from "@mui/material";

function FilterButton({ to, end = false, children }) {
  return (
    <NavLink to={to} end={end} style={{ textDecoration: "none" }}>
      {({ isActive }) => (
        <Button
          component="span"
          size="small"
          variant={isActive ? "contained" : "outlined"}
          disableElevation
          sx={{ textTransform: "none" }}
        >
          {children}
        </Button>
      )}
    </NavLink>
  );
}

const CategoryList = ({ categories = [] }) => {
  if (categories.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        No hay categorías para mostrar
      </Typography>
    );
  }

  return (
    <Box
      component="nav"
      className={"filter-container"}
      aria-label="Filtrar por categoría"
    >
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        Filtrar Por
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{
          flexWrap: "wrap",
        }}
      >
        <FilterButton to="/products" end>
          Todas
        </FilterButton>

        {categories.map((category) => (
          <FilterButton
            key={category.id}
            to={`/category/${encodeURIComponent(category.name)}`}
          >
            {category.name}
          </FilterButton>
        ))}
      </Stack>
    </Box>
  );
};

export default CategoryList;
