import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductStoreService } from '../../../../core/store/product-store-service';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilterComponent {
  public productStore = inject(ProductStoreService)

  public get categories() {
    return this.productStore.getCategories()

  }

}
