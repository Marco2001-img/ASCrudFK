import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepaGuardar } from './depa-guardar';

describe('DepaGuardar', () => {
  let component: DepaGuardar;
  let fixture: ComponentFixture<DepaGuardar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepaGuardar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepaGuardar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
