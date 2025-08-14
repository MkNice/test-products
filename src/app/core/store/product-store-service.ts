import { computed, DestroyRef, effect, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Category, localStorageKeys } from '../../shared/constants/enums';
import { IProduct } from '../../shared/models/Product.interface';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { LocalStorageService } from '../services/local-storage.service';
import { IFavoritesStorage } from '../../shared/models/localStorage.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductStoreService {
  public categories: WritableSignal<Category[]> = signal([Category.ALL, Category.ACCESSORY, Category.COMPUTER_COMPONENTS, Category.TECHNOLOGY])
  public products: WritableSignal<IProduct[]> = signal([])
  public querrySearch: WritableSignal<string> = signal('')
  public currentCategory: WritableSignal<string> = signal(Category.ALL)

  public debounceQuerry: WritableSignal<string> = signal('');
  private destroyRef: DestroyRef = inject(DestroyRef);

  public debounce = effect(this.debounceCB.bind(this))

  public getFilteredProducts = computed(this.filterCB.bind(this))
  private favoriteIds: WritableSignal<Set<number>> = signal(new Set())

  public productsView = computed(() => {
    console.log('computed');
    
    this.products().map(product => ({ ...product, isFavorite: this.favoriteIds().has(product.id) }))
  })
  public saveLocalStorage = effect(() => {
    const ids = this.favoriteIds();
    console.log('effect');
    
    this.localStorage.setItem<Set<number>>(localStorageKeys.PRODUCTS, ids)
  })
  private http: HttpClient = inject(HttpClient)
  private localStorage: LocalStorageService = inject(LocalStorageService)

  constructor() {
    this.loadProducts();
    this.initializeLocalStorage()
  }
  public getCategories(): Category[] {
    return this.categories()
  }

  public getProducts(): IProduct[] {
    return this.products()
  }

  public search(querry: string): void {
    this.querrySearch.set(querry)
  }

  public filterByCategory(category: string): void {
    this.currentCategory.set(category)
  }

  private debounceCB(): void {
    const querry = this.querrySearch()
    timer(200)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.debounceQuerry.set(querry)
      })
  }
  private filterCB(): IProduct[] {
    const querry = this.debounceQuerry().toLowerCase().trim();
    const category = this.currentCategory();

    return this.products().filter(product => product.name.toLowerCase().startsWith(querry) && (category === product.category || category === Category.ALL
    ))
  }

  private loadProducts(): void {
    this.http.get<IProduct[]>('./assets/products.json')
      .pipe(takeUntilDestroyed())
      .subscribe((products) => {
        this.products.set(products)
        this.initializeLocalStorage();
      })
  }

  public initializeLocalStorage(): void {
    const favorites = this.getFavorites();
    if (!favorites.length) return;
    this.favoriteIds.set(new Set(favorites))


    // if (favorites.length) {
    //   return this.products.set(this.products().map((product, idx) => {
    //     return { ...product, isFavorite: favorites[idx].isFavorite }
    //   }))
    // };

    // const withFavorite = this.products().map((product) => ({ id: product.id, isFavorite: product.isFavorite }))
    // this.localStorage.setItem<IFavoritesStorage>(localStorageKeys.PRODUCTS, withFavorite)
  }
  public isFavorite(id: number): boolean {
    return this.favoriteIds().has(id)
  }

  public toggleFavorite(productId: number): void {
    this.favoriteIds.update(prevValue => {
      const next = new Set(prevValue);
      next.has(productId) ? next.delete(productId) : next.add(productId)
      return next
    })

    // const favorites = this.getFavorites();

    // if (favorites.length) {
    //   const updatedFavorites = favorites.map(({ id, isFavorite }) => {
    //     const updateFavorite = (id === productId) ? !isFavorite : isFavorite
    //     return { id, isFavorite: updateFavorite }
    //   })
    //   this.products.set(this.products().map(product => {
    //     const updateFavorite = (product.id === productId) ? !product.isFavorite : product.isFavorite

    //     return { ...product, isFavorite:updateFavorite }
    //   }))

    //   return this.localStorage.setItem<IFavoritesStorage>(localStorageKeys.PRODUCTS, updatedFavorites)
    // }

    // this.localStorage.setItem<IFavoritesStorage>(localStorageKeys.PRODUCTS, favorites)

  }

  public getFavorites(): number[] {
    return this.localStorage.getItem<number>(localStorageKeys.PRODUCTS)
  }

}
