import { apiFetch } from "@/service/api";
import {
  DeleteSeriesResponse,
  PostSeriesRequest,
  PostSeriesResponse,
} from "../interfaces/postseries.interface";

export function getSeries() {
  return apiFetch("/series");
}

export function postSeries(data: PostSeriesRequest) {
  return apiFetch("/series", {
    method: "POST",
    body: JSON.stringify({
      ...data,
      estreno: 2024,
      calificacion: 5,
      plataforma: "Netflix",
    }),
  });
}

export function deleteSeries(id: number) {
  return apiFetch(`/series/${id}`, {
    method: "DELETE",
  });
}