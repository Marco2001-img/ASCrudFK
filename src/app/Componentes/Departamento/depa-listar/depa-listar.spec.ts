import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepaListar } from './depa-listar';

describe('DepaListar', () => {
  let component: DepaListar;
  let fixture: ComponentFixture<DepaListar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepaListar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepaListar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
