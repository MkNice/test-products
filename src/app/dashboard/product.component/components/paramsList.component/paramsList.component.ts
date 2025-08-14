import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductStoreService } from '../../../../core/store/product-store-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-params-list',
  imports: [RouterModule],
  templateUrl: './paramsList.component.html',
  styleUrl: './paramsList.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParamsListComponent {
  public productStore = inject(ProductStoreService)

  public get categories() {
    return this.productStore.getCategories()
  }

  public search(target: EventTarget | null): void {
    if (!target) return;
    const querry = (target as HTMLInputElement).value
    this.productStore.search(querry)
  }

  public selectCategory(target: EventTarget | null): void {
    if (!target) return;
    const category = (target as HTMLInputElement).value
    this.productStore.currentCategory.set(category)
  }
}
