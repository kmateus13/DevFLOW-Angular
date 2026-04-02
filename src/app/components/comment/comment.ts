import { Component, inject, input, output } from '@angular/core';
import { CommentResponseDTO, CommentService } from '../../services/comment-service';
import { RelativeTimePipe } from '../../pipes/relative-time-pipe';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-comment',
  imports: [RelativeTimePipe],
  templateUrl: './comment.html',
  styleUrl: './comment.css',
})
export class Comment {
  comment = input.required<CommentResponseDTO>();
  private authService = inject(AuthService);

  onDeleteRequest = output<number>();

  canEditOrDelete(): boolean {
    const loggedUser = this.authService.getLoggedUser();

    if (!loggedUser) return false;

    const isOwner = Number(this.comment().authorId) === Number(loggedUser.id);

    const isAdmin = loggedUser.role === 'ADMIN' || loggedUser.role === 'ROLE_ADMIN';

    return isOwner || isAdmin;
  }

  deleteComment() {
    const confirmou = confirm('Tem certeza que deseja apagar este comentário?');
    if (confirmou) {
      this.onDeleteRequest.emit(this.comment().id); 
    }
  }
}
