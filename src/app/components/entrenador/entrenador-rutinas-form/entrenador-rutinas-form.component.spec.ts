import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrenadorRutinasFormComponent } from './entrenador-rutinas-form.component';

describe('EntrenadorRutinasFormComponent', () => {
  let component: EntrenadorRutinasFormComponent;
  let fixture: ComponentFixture<EntrenadorRutinasFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EntrenadorRutinasFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntrenadorRutinasFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
