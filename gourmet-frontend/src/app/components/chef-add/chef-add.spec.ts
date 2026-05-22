import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefAdd } from './chef-add';

describe('ChefAdd', () => {
  let component: ChefAdd;
  let fixture: ComponentFixture<ChefAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
