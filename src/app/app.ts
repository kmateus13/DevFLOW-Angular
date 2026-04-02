import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";
import { Header } from "./components/header/header";
import { CardPost } from "./components/card-post/card-post";
import { Home } from "./home/home";
import { PostDetail } from "./post-detail/post-detail";
import { CreatePost } from "./create-post/create-post";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-blog');
}

