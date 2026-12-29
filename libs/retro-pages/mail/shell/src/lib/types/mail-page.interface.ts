export interface Letter {
  id: string;
  from: string;
  subject: string;
  text: string;
  action?: 'forward' | 'open' | 'reply';
  label?: string;
}
