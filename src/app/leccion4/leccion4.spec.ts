import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leccion4 } from './leccion4';

describe('Leccion4', () => {
  let component: Leccion4;
  let fixture: ComponentFixture<Leccion4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leccion4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leccion4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
