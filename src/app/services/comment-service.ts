import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface CommentRequestDTO {
  content: string;
}

export interface CommentResponseDTO {
  id: number;
  content: string;
  authorName: string;
  authorId: number;
  createdAt: string;
}


@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private http = inject(HttpClient);
   private apiUrl = environment.apiUrl;

  createComment(postId: number, data: CommentRequestDTO) {
    return this.http.post<CommentResponseDTO>(`${this.apiUrl}/posts/${postId}/comments`, data);
  }

  getCommentsByPost(postId: number) {
    return this.http.get<CommentResponseDTO[]>(`${this.apiUrl}/posts/${postId}/comments`);
  }

  deleteComment(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/comments/${id}`); 
  }

}
