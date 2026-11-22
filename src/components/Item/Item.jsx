import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import "./Item.css";

const Item = ({ name, image, description, price, children, variant }) => {
  return (
    <Card className={`product-card product-card--${variant}`}>
      <CardActionArea>
        <CardMedia
          component="img"
          image={image}
          alt={`Imagen de articulo${name}`}
          loading="lazy"
        />
        <CardContent>
          <Typography gutterBottom variant="h5">
            {name}
          </Typography>
          <Typography variant="body2">Descripcion: {description}</Typography>
          <Typography variant="body2">Precio: ${price}</Typography>
        </CardContent>
      </CardActionArea>
      {children}
    </Card>
  );
};
export default Item;
