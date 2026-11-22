import { Box } from "@mui/material";
import "./Footer.css";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        marginTop: "auto",
        padding: "1.5rem 0",
        borderTop: "1px solid var(--border)",
        textAlign: "center",
        color: "var(--text-muted)",
        fontSize: "0.875rem",
      }}
    >
      &copy; 2026 SofTienda. Todos los derechos reservados.
    </Box>
  );
}
export default Footer;
