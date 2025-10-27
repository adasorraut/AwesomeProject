export interface CatFactData {
  fact: string;
  length: number;
}

export interface CatFactResponse {
  currentPage: number;
  data: CatFactData[];
}
