"use client";

import Dialog from "@/components/Dialog";
import { useDeleteSeries } from "../hooks/useDeleteSeries";
import { useState } from "react";

type Props = {
  trigger: React.ReactNode;
  seriesId: number;
  onSuccess?: () => void;
};

export default function DeleteSeriesModal({
  trigger,
  seriesId,
  onSuccess,
}: Props) {
  const { removeSeries, loading, error } = useDeleteSeries();
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = async () => {
    try {
      await removeSeries(seriesId);
      setIsOpen(false);
      onSuccess?.();
      alert("Serie eliminada correctamente");
    } catch {
      alert("Error al eliminar la serie");
    }
  };

  return (
    <Dialog
      trigger={trigger}
      title="Eliminar serie"
      description="¿Estás seguro de eliminar esta serie?"
      size="sm"
      open={isOpen}
      onOpenChange={setIsOpen}
      footer={
        <>
          <button className="px-4 py-2 border rounded">
            Cancelar
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            {loading ? "Eliminando..." : "Eliminar"}
          </button>
        </>
      }
    >
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <p className="text-gray-600">
        Esta acción no se puede deshacer.
      </p>
    </Dialog>
  );
}