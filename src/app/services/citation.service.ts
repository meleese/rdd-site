import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

interface MetadataEntity {
  '@type': string;
  citation?: string;
}

interface RddMetadata {
  '@graph': MetadataEntity[];
}

@Injectable({
  providedIn: 'root'
})
export class CitationService {
  private readonly document = inject(DOCUMENT);

  readonly citation = this.getCitation();

  private getCitation(): string {
    const script = this.document.getElementById('rdd-metadata');

    if (!script?.textContent) {
      return '';
    }

    try {
      const metadata = JSON.parse(script.textContent) as RddMetadata;

      const dataset = metadata['@graph']?.find(
        entity => entity['@type'] === 'Dataset'
      );

      return dataset?.citation ?? '';
    } catch {
      console.warn('Unable to read RDD citation metadata.');
      return '';
    }
  }
}