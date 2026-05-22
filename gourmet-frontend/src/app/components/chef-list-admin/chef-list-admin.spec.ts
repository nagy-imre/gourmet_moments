import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefListAdmin } from './chef-list-admin';

describe('ChefListAdmin', () => {
  let component: ChefListAdmin;
  let fixture: ComponentFixture<ChefListAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefListAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefListAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
