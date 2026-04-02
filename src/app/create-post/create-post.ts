import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostRequestDTO, PostService } from '../services/post-service';
import { PageHeader } from "../components/page-header/page-header";
import { Footer } from "../components/footer/footer";

@Component({
  selector: 'app-create-post',
  imports: [RouterModule, ReactiveFormsModule, PageHeader, Footer],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost implements OnInit {
  private fb = inject(FormBuilder);
  private postService = inject(PostService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isSubmitting = signal(false);

  isEditMode = signal(false);
  editPostId = signal<number | null>(null);

  postForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(5)]]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.isEditMode.set(true);
      this.editPostId.set(Number(id));
      
      this.postService.getPostById(Number(id)).subscribe({
        next: (postExistente) => {
          this.postForm.patchValue({
            title: postExistente.title,
            content: postExistente.content
          });
        }
      });
    }
  }

  onSubmit() {
    if (this.postForm.valid) {
      this.isSubmitting.set(true);
      const formData = this.postForm.value as PostRequestDTO;

      if (this.isEditMode() && this.editPostId()) {
        this.postService.updatePost(this.editPostId()!, formData).subscribe({
          next: () => {
            this.isSubmitting.set(false);
            this.router.navigate(['/post', this.editPostId()]);
          },
          error: (err) => {
            console.error(err);
            this.isSubmitting.set(false);
            alert('Erro ao atualizar post.');
          }
        });
      } else {
        this.postService.createPost(formData).subscribe({
          next: (postCriado) => {
            this.isSubmitting.set(false);
            this.router.navigate(['/post', postCriado.id]); 
          },
          error: (err) => {
            console.error(err);
            this.isSubmitting.set(false);
            alert('Erro ao criar post.');
          }
        });
      }
    }
  }

}
