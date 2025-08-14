import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ListComponent } from "./components/list.component/list.component";

@Component({
  selector: 'app-product',
  imports: [ListComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductComponent {

}
