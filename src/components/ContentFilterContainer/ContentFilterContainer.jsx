import { useEffect, useState } from "react";
import CategoryList from "../CategoryList/CategoryList";
import { getCategories } from "../../services/categorysService";

const ContentFilterContainer = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getCategories()
      .then((data) => {
        if (isMounted) setCategories(data || []);
      })
      .catch((error) => {
        if (isMounted) setError(error.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) return <p>Cargando categorias...</p>;
  if (error) return <p>Error: {error}</p>;

  return <CategoryList categories={categories} />;
};

export default ContentFilterContainer;
