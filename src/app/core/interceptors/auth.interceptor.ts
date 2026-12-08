import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const base = environment.apiUrl.replace(/\/$/, '');
  const url = req.url.split('?')[0];
  
  if (!url.startsWith(base + '/') || url === base + '/auth/login')
    return next(req);
    
  const token = auth.token();
  const enviada = token ? req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  }) : req;
  
  return next(enviada).pipe(catchError((erro: HttpErrorResponse) => {
    
    // C. 401: Token expirou/inválido -> Limpa sessão e redireciona
    if (erro.status === 401 && auth.token() === token) {
      auth.logout(); 
      router.navigate(['/login']);
    }

    // C. 403: Proibido -> Preserva a sessão e exibe feedback
    if (erro.status === 403) {
      // Aqui você pode usar um MatSnackBar, Toastr, ou um alert mesmo.
      // Estou usando alert para garantir que funcione sem dependências extras.
      alert('Acesso negado. Você não tem permissão para realizar esta ação.');
    }

    return throwError(() => erro);
  }));
};