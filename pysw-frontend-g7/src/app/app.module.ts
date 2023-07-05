import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { LoginService } from './services/login/login.service';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './components/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { PlanComponent } from './components/plan/plan.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { InstalacionesComponent } from './components/instalaciones/instalaciones.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { RutinasComponent } from './components/rutinas/rutinas.component';
import { GenerarRutinaComponent } from './components/entrenador/generar-rutina/generar-rutina.component';
import { PerfilEntrenadorComponent } from './components/entrenador/perfil-entrenador/perfil-entrenador.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    LoginComponent,
    PlanComponent,
    ContactoComponent,
    InstalacionesComponent,
    PerfilComponent,
    RutinasComponent,
    GenerarRutinaComponent,
    PerfilEntrenadorComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [LoginService],
  bootstrap: [AppComponent]
})
export class AppModule { }
