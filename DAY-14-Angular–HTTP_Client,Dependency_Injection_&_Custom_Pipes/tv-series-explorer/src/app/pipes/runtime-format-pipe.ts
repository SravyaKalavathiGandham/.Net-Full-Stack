import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'runtimeFormat', standalone: true })
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes === null || minutes === undefined || minutes <= 0) {
      return 'N/A';
    }
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hrs === 0) return `${mins} mins`;
    const hrLabel = hrs === 1 ? 'hr' : 'hrs';
    return mins === 0 ? `${hrs} ${hrLabel}` : `${hrs} ${hrLabel} ${mins} mins`;
  }
}
