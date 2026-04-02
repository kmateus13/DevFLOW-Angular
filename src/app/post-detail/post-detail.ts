import { Component, inject, signal } from '@angular/core';
import { Comment } from "../components/comment/comment";
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostResponseDTO, PostService } from '../services/post-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommentResponseDTO, CommentService } from '../services/comment-service';
import { RelativeTimePipe } from '../pipes/relative-time-pipe';
import { PageHeader } from "../components/page-header/page-header";
import { AuthService } from '../services/auth-service';
import { Footer } from "../components/footer/footer";

@Component({
  selector: 'app-post-detail',
  imports: [Comment, RouterModule, ReactiveFormsModule, RelativeTimePipe, PageHeader, Footer],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css',
})
export class PostDetail {
  private route = inject(ActivatedRoute);
  private postService = inject(PostService);
  private authService = inject(AuthService);
  private commentService = inject(CommentService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  post = signal<PostResponseDTO | null>(null);
  isLoading = signal(true);
  isSubmittingComment = signal(false);

  comments = signal<CommentResponseDTO[]>([]);

  commentForm = this.fb.group({
    content: ['', [Validators.required, Validators.minLength(2)]]
  });

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const postId = Number(id);

      // Buscar POST
      this.postService.getPostById(postId).subscribe({
        next: (dados) => {
          this.post.set(dados);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Erro ao buscar post:', err);
          this.isLoading.set(false);
        }
      });

      // Buscar Comentarios do POST
      this.commentService.getCommentsByPost(postId).subscribe({
        next: (dados) => {
          this.comments.set(dados)
        },
        error: (err) => {
          console.error('Erro ao buscar comentários:', err);
        }
      });
    }
  }

  onAddComment() {
    if (this.commentForm.valid) {
      this.isSubmittingComment.set(true);

      const currentPost = this.post();
      if (!currentPost) return;

      const requestData = { content: this.commentForm.value.content! };


      this.commentService.createComment(currentPost.id, requestData).subscribe({
        next: (novoComentario) => {
          this.isSubmittingComment.set(false);
          this.commentForm.reset(); 

          this.comments.update(listaAntiga => [...listaAntiga, novoComentario]);
        },
        error: (err) => {
          console.error('Erro ao comentar:', err);
          this.isSubmittingComment.set(false);
          alert('Erro ao enviar o comentário.');
        }
      });
    }
  }

  canEditOrDelete(): boolean {
    const currentPost = this.post();
    const loggedUser = this.authService.getLoggedUser();

    if (!currentPost || !loggedUser) return false;

    const isOwner = currentPost.authorId === loggedUser.id;

    const isAdmin = loggedUser.role === 'ADMIN' || loggedUser.role === 'ROLE_ADMIN';

    return isOwner || isAdmin;
  }


  deletePost() {
    const postAtual = this.post();
    if (!postAtual) return;

    const confirmou = confirm('Tem certeza que deseja apagar este post? Isso apagará todos os comentários também.');
    
    if (confirmou) {
      this.postService.deletePost(postAtual.id).subscribe({
        next: () => {
          alert('Post apagado com sucesso!');
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Erro ao deletar post', err);
          alert('Erro ao apagar. Você tem permissão?');
        }
      });
    }
  }

  editPost() {
    const postAtual = this.post();
    if (postAtual) {
      this.router.navigate(['/post/edit', postAtual.id]); 
    }
  }


  deleteComment(commentId: number) {
    this.commentService.deleteComment(commentId).subscribe({
      next: () => {
        this.comments.update(listaAntiga => listaAntiga.filter(c => c.id !== commentId));
      },
      error: (err) => {
        console.error('Erro ao deletar:', err);
      }
    });
  }

  likePost() {
  const currentPost = this.post();
  if (!currentPost) return;

  this.postService.toggleLike(currentPost.id).subscribe({
    next: () => {
      this.post.update(p => {
        if (!p) return null;
        const novoStatus = !p.likedByMe;
        return {
          ...p,
          likedByMe: novoStatus,
          likeCount: novoStatus ? p.likeCount + 1 : p.likeCount - 1
        };
      });
    },
    error: (err) => console.error('Erro ao curtir:', err)
  });
}
  
}
