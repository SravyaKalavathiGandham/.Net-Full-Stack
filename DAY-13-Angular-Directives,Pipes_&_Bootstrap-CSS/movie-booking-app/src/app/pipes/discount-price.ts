import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountPrice',
  standalone: true
})
export class DiscountPricePipe implements PipeTransform {

  transform(price: number, discount: number): number {

    if (price < 0 || discount <= 0) {
      return price;
    }

    const discountedPrice = price - (price * discount);

    return Number(discountedPrice.toFixed(2));

  }

}