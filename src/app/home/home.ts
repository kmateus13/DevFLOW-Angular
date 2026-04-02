import { Component, inject, OnInit, signal } from '@angular/core';
import { CardPost } from "../components/card-post/card-post";
import { Header } from "../components/header/header";
import { PostResponseDTO, PostService } from '../services/post-service';
import { Footer } from "../components/footer/footer";

@Component({
  selector: 'app-home',
  imports: [CardPost, Header, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
 private postService = inject(PostService);
  
  posts = signal<PostResponseDTO[]>([]);

  ngOnInit() {
    this.postService.getPosts().subscribe({
      next: (dados) => {
        this.posts.set(dados);
      },
      error: (err) => console.error('Erro ao buscar posts:', err)
    });
  }
}
