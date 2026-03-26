"use client";

import SeriesCard from "@/components/SeriesCard"; // luego lo cambiamos bien
import { useGetSeries } from "./hooks/useGetSeries";
import { useState } from "react";
import SeriesDetailModal from "./components/SeriesDetailModal";
import { Pencil, Trash2 } from "lucide-react";
import SeriesFormModal from "./components/SeriesFormModal";
import DeleteSeriesModal from "./components/DeleteSeriesModal";
import CategoryFilter from "./components/CategoryFilter";

function SeriesPage() {
  const { series, loading, error, refetch } = useGetSeries();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    ...new Set(series.map((item) => item.genero)),
  ];

  const filteredSeries =
    selectedCategory === "all"
      ? series
      : series.filter((item) => item.genero === selectedCategory);

  return (
    <div className="bg-yellow-600 min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-8 text-black">Series</h1>

      <SeriesFormModal
        trigger={
          <button className="mb-6 px-4 py-2 bg-blue-600 text-white rounded">
            Agregar Serie
          </button>
        }
        onSuccess={refetch}
      />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <p className="text-black">Cargando series...</p>
        ) : error ? (
          <p className="text-red-500">Error al cargar las series</p>
        ) : (
          
          filteredSeries.map((item) => (
            <SeriesCard
              key={item.id}
              title={item.titulo}
              synopsis={item.sinopsis}
              image={item.urlPortada}
              genre={item.genero}
              actions={
                <>
                  <SeriesFormModal
                    series={item}
                    trigger={
                      <button className="text-blue-600 flex items-center gap-1 text-sm">
                        <Pencil size={16} />
                      </button>
                    }
                    onSuccess={refetch}
                  />

                  <DeleteSeriesModal
                    seriesId={item.id}
                    trigger={
                      <button className="text-red-600 flex items-center gap-1 text-sm">
                        <Trash2 size={16} />
                      </button>
                    }
                    onSuccess={refetch}
                  />
                </>
              }
              detailTrigger={
                <SeriesDetailModal
                  series={item}
                  trigger={
                    <button className="w-full rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800">
                      Ver detalles
                    </button>
                  }
                />
              }
            />
          ))
        )}
      </div>
    </div>
  );
}

export default SeriesPage;