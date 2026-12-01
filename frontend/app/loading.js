// função de carregamento para o Next.js 13
// Evita necessidade de criar um componente de carregamento para cada página
// Evita usar <Suspense> em cada página
import Mensagem from "@/components/Mensagem/Mensagem";

export default function Loading() {
  return <Mensagem texto="Carregando..." />;
}
