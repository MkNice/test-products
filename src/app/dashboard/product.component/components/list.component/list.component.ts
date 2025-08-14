import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FilterComponent } from "../filter.component/filter.component";

@Component({
  selector: 'app-list',
  imports: [FilterComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListComponent {
  public stat = {
    id: 0,
    name: "Camera",
    category: "technology",
    description: "Smart camera with protect lazer",
    price: 800
  }
}
