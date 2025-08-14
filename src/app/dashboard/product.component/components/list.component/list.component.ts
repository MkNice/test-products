import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { ProductStoreService } from '../../../../core/store/product-store-service';
import { IProduct } from '../../../../shared/models/Product.interface';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListComponent {
  private productStore = inject(ProductStoreService)
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute)

  public get products(): IProduct[] {
    let mode = 'all'
    this.activatedRoute.data.subscribe((data) => {
      const isEmpty = !!Object.keys(data).length
      if (!isEmpty) return;
      mode = data['mode']
    })
    return mode === 'all' ? this.productStore.getFilteredProducts() : this.productStore.favorites()

  }

  public toggleFavorite(id: number) {
    this.productStore.toggleFavorite(id)
  }
  public getAction(isFavorite: boolean): string {
    return !isFavorite ? 'Add to' : 'Remove from'
  }
}
