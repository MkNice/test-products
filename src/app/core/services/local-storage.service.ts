import { Injectable } from '@angular/core';
import { localStorageKeys } from '../../shared/constants/enums';
import { LocalStorageKeys } from '../../shared/types/localStorage.type';
import { IFavoritesStorage } from '../../shared/models/localStorage.interface';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  public getItem<T>(key: LocalStorageKeys): T[] {
    const data = localStorage.getItem(key) || '[]'
    return this.parseData(data);
  }

  public setItem<T>(key: keyof typeof localStorageKeys, favoritesProduct: T): void {
    const data = this.strinjifyData(favoritesProduct);
    localStorage.setItem(key, data)
  }

  private strinjifyData<T>(data: T): string {
    return JSON.stringify(data)
  }
  private parseData<T>(data: string): T {
    return JSON.parse(data)
  }
}
