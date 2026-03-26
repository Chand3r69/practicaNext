export interface PostSeriesRequest {
  titulo: string;
  genero: string;
  sinopsis: string;
  urlPortada: string;
}

export interface PostSeriesResponse {
  id: number;
  titulo: string;
  genero: string;
  sinopsis: string;
  urlPortada: string;
}

export interface DeleteSeriesResponse {
  message: string;
}