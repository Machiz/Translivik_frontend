import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: 'app-servicio-form',
  imports: [],
  template: `<p>transaction-form works!</p>`,
  styleUrl: './servicio-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicioFormComponent{ }
