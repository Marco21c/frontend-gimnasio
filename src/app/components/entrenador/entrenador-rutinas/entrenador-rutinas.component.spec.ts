import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrenadorRutinasComponent } from './entrenador-rutinas.component';

describe('EntrenadorRutinasComponent', () => {
  let component: EntrenadorRutinasComponent;
  let fixture: ComponentFixture<EntrenadorRutinasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EntrenadorRutinasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntrenadorRutinasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
