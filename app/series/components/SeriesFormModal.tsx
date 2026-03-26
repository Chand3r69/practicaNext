"use client";

import Dialog from "@/components/Dialog";
import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { PostSeriesRequest } from "../interfaces/postseries.interface";
import { usePostSeries } from "../hooks/usePostSeries";
import { safeParse } from "valibot";
import { seriesSchema } from "@/validations/series.schema";

type Props = {
  trigger: React.ReactNode;
  series?: PostSeriesRequest;
  onSuccess?: () => void;
};

export default function SeriesFormModal({
  trigger,
  series,
  onSuccess,
}: Props) {
  const { createSeries, loading, error } = usePostSeries();
  const [isOpen, setIsOpen] = useState(false);

  const [titulo, setTitulo] = useState(series?.titulo ?? "");
  const [genero, setGenero] = useState(series?.genero ?? "");
  const [sinopsis, setSinopsis] = useState(series?.sinopsis ?? "");
  const [urlPortada, setUrlPortada] = useState(series?.urlPortada ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async () => {
    const payload: PostSeriesRequest = {
      titulo,
      genero,
      sinopsis,
      urlPortada,
    };

    const result = safeParse(seriesSchema, payload);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.issues.forEach((issue) => {
        const field = issue.path?.[0]?.key;
        if (typeof field === "string") {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    setErrors({});

    try {
      await createSeries(payload);
      alert("Serie creada correctamente");
      setIsOpen(false);
      onSuccess?.();
    } catch {
      alert("Error al crear la serie");
    }
  };

  const inputStyle =
    "w-full border rounded-lg px-3 py-2 text-sm outline-none";

  return (
    <Dialog
      trigger={trigger}
      title={series ? "Editar serie" : "Crear serie"}
      description="Completa la información de la serie"
      open={isOpen}
      onOpenChange={setIsOpen}
      footer={
        <div className="flex gap-3 justify-end">
          <DialogPrimitive.Close asChild>
            <button className="px-4 py-2 border rounded">
              Cancelar
            </button>
          </DialogPrimitive.Close>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {error && <p className="text-red-500">{error}</p>}

        <input
          className={inputStyle}
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <input
          className={inputStyle}
          placeholder="Género"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
        />

        <textarea
          className={inputStyle}
          placeholder="Sinopsis"
          value={sinopsis}
          onChange={(e) => setSinopsis(e.target.value)}
        />

        <input
          className={inputStyle}
          placeholder="URL de imagen"
          value={urlPortada}
          onChange={(e) => setUrlPortada(e.target.value)}
        />
      </div>
    </Dialog>
  );
}