import { Component, signal, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { fromEvent, bufferTime } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('buffer-stream-demo');

  ngAfterViewInit(): void {
    const button = document.getElementById('clickMe');

    if (button) {
      const clickStream$ = fromEvent(button, 'click');

      clickStream$
        .pipe(bufferTime(3000))
        .subscribe((bufferedClicks) => {
          console.log('Buffered Clicks:', bufferedClicks.length);
          if (bufferedClicks.length > 0) {
            alert(`You clicked ${bufferedClicks.length} time(s) in 3 seconds!`);
          }
        });
    }
  }
}
