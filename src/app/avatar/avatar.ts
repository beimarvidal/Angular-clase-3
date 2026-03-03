import { Component, signal} from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.html',
  styleUrls: ['./avatar.scss'],
})
export class AvatarComponent {
  colorFondo = signal<string>('blue');
  tamano = signal<number>(200);
  tieneLentes = signal<boolean>(false);
  tipoExpresion = signal<number>(1); // 1 = neutral, 2 = feliz, 3 = triste
  nombre = signal<string>('Mi Avatar'); 
  asignarColorPorNombre(nombre: string) {

  switch (nombre) {
    case 'rojo':
      this.colorFondo.set('#ff0000');
      break;

    case 'azul':
      this.colorFondo.set('#2196f3');
      break;

    case 'verde':
      this.colorFondo.set('#4caf50');
      break;

    case 'amarillo':
      this.colorFondo.set('#ffeb3b');
      break;

    case 'morado':
      this.colorFondo.set('#9c27b0');
      break;

    default:
      this.colorFondo.set('#cccccc'); // color por defecto
  } 
}
    estaGirando = signal<boolean>(true);

    cambiarColor(event: Event) {
      const input = event.target as HTMLInputElement;
      this.colorFondo.set(input.value);
    } 
    cambiarTamano(event: Event) {
      const input = event.target as HTMLInputElement;
      this.tamano.set(Number(input.value));
    }   
    toggleLentes() {
      this.tieneLentes.update(flag=> !flag);
    }
    setExpresion(tipo: number) {
      this.tipoExpresion.set(tipo);
    } 
    cambiarNombre(event: Event) {
      const input = event.target as HTMLInputElement;
      const valor = input.value.toLowerCase();
      this.nombre.set(input.value);
      this.asignarColorPorNombre(valor);
    }

    toggleGiro() {
      this.estaGirando.update(flag => !flag);
    }
    

}
