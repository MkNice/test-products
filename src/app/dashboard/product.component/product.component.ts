import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ListComponent } from "./components/list.component/list.component";
import { ParamsListComponent } from './components/paramsList.component/paramsList.component';

@Component({
  selector: 'app-product',
  imports: [ListComponent, ParamsListComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductComponent {

}
