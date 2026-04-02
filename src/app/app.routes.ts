import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { CreatePost } from './create-post/create-post';
import { PostDetail } from './post-detail/post-detail';
import { Register } from './register/register';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
    { path: "login", component: Login, canActivate: [guestGuard] },
    { path: "register", component: Register, canActivate: [guestGuard] },

    { path: "home", component: Home, canActivate: [authGuard] },
    { path: "post/create", component: CreatePost, canActivate: [authGuard] },
    { path: "post/:id", component: PostDetail, canActivate: [authGuard] },
    { path: 'post/edit/:id', component: CreatePost, canActivate: [authGuard] },

    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
