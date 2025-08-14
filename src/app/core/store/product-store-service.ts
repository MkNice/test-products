import { Injectable, signal, WritableSignal } from '@angular/core';
import { Category } from '../../shared/constants/enums';

@Injectable({
  providedIn: 'root'
})
export class ProductStoreService {
  public categories: WritableSignal<Category[]> = signal([Category.ACCESSORY, Category.COMPUTER_COMPONENTS, Category.TECHNOLOGY])

  public getCategories(): Category[] {
    return this.categories()
  }
}
