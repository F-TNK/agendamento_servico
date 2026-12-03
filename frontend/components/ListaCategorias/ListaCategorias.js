import CardCategorias from "../CardCategorias/CardCategorias";
import styles from "./ListaCategorias.module.css";

export default function ListaCategorias({ categorias, aoEditar }) {
  if (categorias.length === 0) {
    return <p>Nenhuma categoria cadastrada.</p>;
  }

  return (
    <ul className={styles.lista}>
      {categorias.map((categoria) => (
        <CardCategorias
          key={categoria.id}
          categoria={categoria}
          aoEditar={aoEditar}
        />
      ))}
    </ul>
  );
}
