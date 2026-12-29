export interface Thing {
  x: number;
  y: number;
}

export interface Enemy extends Thing {
  mark: string;
}
