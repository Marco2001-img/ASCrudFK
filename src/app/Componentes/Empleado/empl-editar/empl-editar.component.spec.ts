import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplEditarComponent } from './empl-editar.component';

describe('EmplEditarComponent', () => {
  let component: EmplEditarComponent;
  let fixture: ComponentFixture<EmplEditarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplEditarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplEditarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
