import Dialog from "@/components/Dialog";

type Series = {
  id: number;
  titulo: string;
  sinopsis: string;
  urlPortada: string;
  genero: string;
};

type Props = {
  series: Series;
  trigger: React.ReactNode;
};

export default function SeriesDetailModal({ series, trigger }: Props) {
  return (
    <Dialog
      trigger={trigger}
      title={series.titulo}
      description={series.sinopsis}
      image={series.urlPortada}
      size="md"
      footer={
        <p className="font-semibold text-lg text-purple-600">
          {series.genero} 
        </p>
      }
    >
      <div>Información detallada de la serie</div>
    </Dialog>
  );
}