import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relativeTime',
})
export class RelativeTimePipe implements PipeTransform {
  transform(value: string | undefined): string {
    if (!value) return '';

    const date = new Date(value);
    const now = new Date();

    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return 'agora mesmo';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `há ${diffInMinutes} min`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `há ${diffInHours} h`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInDays <= 3) {
      return diffInDays === 1 ? 'há 1 dia' : `há ${diffInDays} dias`;
    }

    return new Intl.DateTimeFormat('pt-BR').format(date);
  }
}
