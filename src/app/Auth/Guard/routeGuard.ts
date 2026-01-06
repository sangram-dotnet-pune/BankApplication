import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const routeGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = localStorage.getItem('authToken');
  console.log(token)

  if (token) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
