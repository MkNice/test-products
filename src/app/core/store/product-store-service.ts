import { computed, DestroyRef, effect, inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Category, localStorageKeys } from '../../shared/constants/enums';
import { IProduct } from '../../shared/models/Product.interface';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { LocalStorageService } from '../services/local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ProductStoreService {
  public categories: WritableSignal<Category[]> = signal([Category.ALL, Category.ACCESSORY, Category.COMPUTER_COMPONENTS, Category.TECHNOLOGY])
  public currentCategory: WritableSignal<string> = signal(Category.ALL)
  public products: WritableSignal<IProduct[]> = signal([])
  public querrySearch: WritableSignal<string> = signal('')

  public debounceQuerry: WritableSignal<string> = signal('');

  public getFilteredProducts = computed(this.filterCB.bind(this))
  public debounce = effect(this.debounceCB.bind(this))
  public saveLocalStorage = effect(this.saveLocalStorageCB.bind(this))
  public favorites = computed(() => {
    return this.products().filter((product) => this.favoriteIds().has(product.id))
  })

  private productsView = computed(this.productViewCB.bind(this))
  private favoriteIds: WritableSignal<Set<number>> = signal(new Set())
  private destroyRef: DestroyRef = inject(DestroyRef);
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

  public initializeLocalStorage(): void {
    const favorites = this.getFavorites();

    if (!favorites.length) return;
    this.favoriteIds.set(new Set(favorites))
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
  }

  public getFavorites(): number[] {
    return this.localStorage.getItem<number>(localStorageKeys.PRODUCTS)
  }

  private productViewCB() {
    return this.products().map(product => ({ ...product, isFavorite: this.favoriteIds().has(product.id) }))
  }

  private saveLocalStorageCB() {
    const ids = this.favoriteIds();
    console.log(ids);

    this.localStorage.setItem<number[]>(localStorageKeys.PRODUCTS, [...ids])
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

    return this.productsView().filter(product => product.name.toLowerCase().startsWith(querry) && (category === product.category || category === Category.ALL
    ))
  }

  private loadProducts(): void {
    this.http.get<IProduct[]>('./assets/products.json')
      .pipe(takeUntilDestroyed())
      .subscribe((products) => {
        this.products.set(products)
      })
  }
}
