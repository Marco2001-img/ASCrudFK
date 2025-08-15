import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepaEditar } from './depa-editar';

describe('DepaEditar', () => {
  let component: DepaEditar;
  let fixture: ComponentFixture<DepaEditar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepaEditar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepaEditar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
