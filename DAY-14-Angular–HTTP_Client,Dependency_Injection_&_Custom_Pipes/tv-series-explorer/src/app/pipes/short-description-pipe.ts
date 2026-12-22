import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'shortDescription', standalone: true })
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength: number = 120): string {
    if (!value) return 'No description available.';
    const plainText = value.replace(/<[^>]*>/g, '').trim();
    if (plainText.length <= maxLength) return plainText;
    return plainText.slice(0, maxLength).trimEnd() + '...';
  }
}
