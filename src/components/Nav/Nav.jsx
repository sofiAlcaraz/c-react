import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* LOGO */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              mr: 4,
              fontWeight: 700,
              letterSpacing: ".2rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            Shopia
          </Typography>

          {/* MENU MOBILE */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              color="inherit"
              onClick={handleOpenNavMenu}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
            >
              <MenuItem onClick={handleCloseNavMenu}>
                <Link to="/">Home</Link>
              </MenuItem>

              <MenuItem onClick={handleCloseNavMenu}>
                <Link to="/products">Productos</Link>
              </MenuItem>

              <MenuItem onClick={handleCloseNavMenu}>
                <Link to="/cart">Carrito ({totalItems})</Link>
              </MenuItem>
            </Menu>
          </Box>

          {/* MENU DESKTOP */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              gap: 2,
            }}
          >
            <Button component={Link} to="/" color="inherit">
              Home
            </Button>

            <Button component={Link} to="/products" color="inherit">
              Productos
            </Button>
          </Box>

          <IconButton
            component={Link}
            to="/cart"
            color="inherit"
            aria-label={`Carrito con ${totalItems} productos`}
          >
            <Badge badgeContent={totalItems} color="error">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Nav;
