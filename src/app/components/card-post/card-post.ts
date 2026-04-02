import { Component, input } from '@angular/core';
import { PostResponseDTO } from '../../services/post-service';
import { RouterModule } from '@angular/router';
import { RelativeTimePipe } from '../../pipes/relative-time-pipe';

@Component({
  selector: 'app-card-post',
  imports: [RouterModule, RelativeTimePipe],
  templateUrl: './card-post.html',
  styleUrl: './card-post.css',
})
export class CardPost {
  post = input.required<PostResponseDTO>();
}
