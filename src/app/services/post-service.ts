import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PostResponseDTO {
  id: number;
  title: string;
  content: string;
  authorName: string;
  authorId: number;
  createdAt: string;
  likeCount: number;
  likedByMe: boolean;
}

export interface PostRequestDTO {
  title: string;
  content: string;
}

@Injectable({
  providedIn: 'root',
})


export class PostService {
  private http = inject(HttpClient);

   private apiUrl = environment.apiUrl;
  getPosts() {
    return this.http.get<PostResponseDTO[]>(`${this.apiUrl}/posts`);
  }

  createPost(data: PostRequestDTO) {
    return this.http.post<PostResponseDTO>(`${this.apiUrl}/posts`, data);
  }

  getPostById(id: number) {
    return this.http.get<PostResponseDTO>(`${this.apiUrl}/posts/${id}`);
  }

  deletePost(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/posts/${id}`);
  }

  updatePost(id: number, data: PostRequestDTO) {
    return this.http.put<PostResponseDTO>(`${this.apiUrl}/posts/${id}`, data);
  }

  toggleLike(postId: number) {
  return this.http.post<void>(`${this.apiUrl}/posts/${postId}/like`, {});
}

}
