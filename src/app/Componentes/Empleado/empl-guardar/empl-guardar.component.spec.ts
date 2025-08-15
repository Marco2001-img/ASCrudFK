import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplGuardarComponent } from './empl-guardar.component';

describe('EmplGuardarComponent', () => {
  let component: EmplGuardarComponent;
  let fixture: ComponentFixture<EmplGuardarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplGuardarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplGuardarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
