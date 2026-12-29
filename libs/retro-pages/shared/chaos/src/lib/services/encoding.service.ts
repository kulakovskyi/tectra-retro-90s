import { Injectable, signal } from '@angular/core';
import { ENCODERS } from '../data/encoding.data';

@Injectable()
export class EncodingService {
  readonly current = signal('plain');
  private readonly originals = new Map<Text, { before: string; after: string }>();

  apply(encoding: string): void {
    this.restore();
    const encode = ENCODERS[encoding];
    const root = document.querySelector('.site');
    if (!encode || !root) {
      return;
    }
    this.current.set(encoding);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      const before = node.data;
      if (/[a-z0-9]/i.test(before)) {
        const after = encode(before);
        node.data = after;
        this.originals.set(node, { before, after });
      }
    }
  }

  restore(): void {
    this.originals.forEach(({ before, after }, node) => {
      if (node.data === after) {
        node.data = before;
      }
    });
    this.originals.clear();
    this.current.set('plain');
  }
}
