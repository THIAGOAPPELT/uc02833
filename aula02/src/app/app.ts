import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TagParagrafo } from './tag-paragrafo/tag-paragrafo';
import { TagsH } from './tags-h/tags-h';

@Component({
  imports: [RouterOutlet, TagParagrafo, TagsH],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula02');
}
