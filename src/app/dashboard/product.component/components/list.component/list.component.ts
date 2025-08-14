import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ProductStoreService } from '../../../../core/store/product-store-service';
import { IProduct } from '../../../../shared/models/Product.interface';
import { ParamsListComponent } from '../paramsList.component/paramsList.component';

@Component({
  selector: 'app-list',
  imports: [ParamsListComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListComponent {
  public productStore = inject(ProductStoreService)

  public get products():IProduct[]{
    return this.productStore.getFilteredProducts()
  }

  public toggleFavorite(id: number){
    this.productStore.toggleFavorite(id)
  }
}
