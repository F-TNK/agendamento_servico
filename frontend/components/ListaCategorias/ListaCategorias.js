import CardCategorias from "../CardCategorias/CardCategorias";

export default function ListaCategorias({ categorias, aoEditar }) {
  if (categorias.length === 0) {
    return <p>Nenhuma categoria cadastrada.</p>;
  }

  return (
    <ul>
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
