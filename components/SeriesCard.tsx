type SeriesCardProps = {
  title: string;
  synopsis: string;
  image: string;
  genre: string;
  actions?: React.ReactNode;
  detailTrigger?: React.ReactNode;
};

export default function SeriesCard({
  title,
  synopsis,
  image,
  genre,
  actions,
  detailTrigger,
}: SeriesCardProps) {
  return (
    <div className="relative group bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col">
      {actions && (
        <div className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition">
          {actions}
        </div>
      )}

      <div className="h-52 flex items-center justify-center bg-gray-50">
        <img
          src={image}
          alt={title}
          className="h-40 object-contain"
        />
      </div>

      <div className="p-4 flex flex-col flex-1 text-gray-800">
        <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded w-fit mb-2">
          {genre}
        </span>

        <h3 className="font-semibold text-lg line-clamp-2">{title}</h3>

        <p className="text-gray-500 text-sm line-clamp-2 mt-1">
          {synopsis}
        </p>

        {detailTrigger && <div className="mt-4">{detailTrigger}</div>}
      </div>
    </div>
  );
}