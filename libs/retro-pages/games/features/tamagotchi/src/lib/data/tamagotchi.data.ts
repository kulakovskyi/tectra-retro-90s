import { Need, Pet } from '../types/tamagotchi.interface';

export const NEEDS: {
  id: Need;
  label: string;
  button: string;
  color: string;
  severity: 'warn' | 'info' | 'success';
}[] = [
  { id: 'food', label: 'Food', button: 'Sausage', color: '#ff6600', severity: 'warn' },
  { id: 'fun', label: 'Fun', button: 'Ribbon', color: '#0066ff', severity: 'info' },
  { id: 'sleep', label: 'Sleep', button: 'Radiator', color: '#00aa00', severity: 'success' },
];

export const NEW_PET: Pet = { food: 70, fun: 60, sleep: 80, age: 0 };
