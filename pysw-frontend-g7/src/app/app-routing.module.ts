import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { PlanComponent } from './components/plan/plan.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { InstalacionesComponent } from './components/instalaciones/instalaciones.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { GenerarRutinaComponent } from './components/entrenador/generar-rutina/generar-rutina.component';
import { PerfilEntrenadorComponent } from './components/entrenador/perfil-entrenador/perfil-entrenador.component';

const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'contacto', component: ContactoComponent},
  {path: 'instalaciones', component: InstalacionesComponent},
  {path: 'login', component: LoginComponent}, 
  {path: 'plan', component: PlanComponent}, 
  {path: 'perfil', component: PerfilComponent},
  {path: 'generar-rutinas', component: GenerarRutinaComponent},
  {path: 'perfil-entrenador', component: PerfilEntrenadorComponent},
  {path: '**', component: HomeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
