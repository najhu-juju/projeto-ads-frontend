import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common'; // Necessário para *ngIf/@if se não usar o novo control flow
@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})

export class MainLayout {
  readonly auth = inject(AuthService);
  private router = inject(Router);
  
  // Expõe o signal do usuário
  usuario = this.auth.usuario;

  sair() {
    this.auth.logout();
    this.router.navigate(['/login']);
 }
}