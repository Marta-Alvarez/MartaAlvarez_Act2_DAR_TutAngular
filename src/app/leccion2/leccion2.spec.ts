import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leccion2 } from './leccion2';

describe('Leccion2', () => {
  let component: Leccion2;
  let fixture: ComponentFixture<Leccion2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leccion2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leccion2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
