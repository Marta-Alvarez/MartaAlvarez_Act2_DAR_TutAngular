import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Tutorial de Angular');

  scrollToTop(): void {   /*botón para subir*/
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

}
