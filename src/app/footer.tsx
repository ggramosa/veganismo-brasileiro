export default function Footer({ note }: { note?: string }) {
  return (
    <footer>
      <p>
        Só entram marcas que dizem, no próprio site, que todos os seus produtos são veganos. Marcas
        apenas cruelty-free ou com só algumas linhas veganas ficam de fora. As linhas mudam: confira
        o rótulo e o site oficial antes de comprar.
      </p>
      {note && <p>{note}</p>}
    </footer>
  );
}
