import { Link, NavLink, useLocation } from "react-router-dom";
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

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const navItems = [
    { label: "Home", to: "/" },
    { label: "Productos", to: "/products" },
  ];
  const { pathname } = useLocation();

  const isRouteActive = (to) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  const [anchorElNav, setAnchorElNav] = useState(null);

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
          <Menu
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
          >
            <MenuItem
              component={NavLink}
              to="/"
              end
              selected={pathname === "/"}
              onClick={handleCloseNavMenu}
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              Home
            </MenuItem>

            <MenuItem
              component={NavLink}
              to="/products"
              selected={pathname.startsWith("/products")}
              onClick={handleCloseNavMenu}
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              Productos
            </MenuItem>

            <MenuItem
              component={NavLink}
              to="/cart"
              selected={pathname.startsWith("/cart")}
              onClick={handleCloseNavMenu}
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              Carrito ({totalItems})
            </MenuItem>
          </Menu>

          {/* MENU DESKTOP */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              gap: 2,
            }}
          >
            {navItems.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <Button
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  end={item.to === "/"}
                  color="inherit"
                  sx={{
                    fontWeight: active ? 700 : 400,
                    borderBottom: active
                      ? "2px solid currentColor"
                      : "2px solid transparent",
                    borderRadius: 0,
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          <IconButton
            component={NavLink}
            to="/cart"
            color="inherit"
            aria-label={`Carrito con ${totalItems} productos`}
            sx={{
              bgcolor: pathname.startsWith("/cart")
                ? "action.selected"
                : "transparent",
            }}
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
