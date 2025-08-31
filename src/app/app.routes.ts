import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { OpenfoodComponent } from './food/openfood.component';
import { ProdutoDetailComponent } from './produto-detail/produto-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
   {
    path: 'openfood', // nova rota
    component: OpenfoodComponent,
  },
{
    path: 'produto/:code',
    component: ProdutoDetailComponent,  // 👈 nova rota para detalhe
  }
];
