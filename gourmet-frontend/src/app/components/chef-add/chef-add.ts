import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-chef-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './chef-add.html',
  styleUrls: ['./chef-add.css']
})
export class ChefAddComponent implements OnInit {

  chefForm: any;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.chefForm = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      cuisine: ['', Validators.required],
      experience: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  submit() {
    if (this.chefForm.invalid) {
      this.chefForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Ellenőrizd a kitöltött adatokat.',
        text: 'Úgy tűnik, hogy néhány mező hibás vagy hiányzik.',
        confirmButtonColor: '#28a745'
      });

      return;
    }

    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';

    this.http.post(url, this.chefForm.value).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Séf sikeresen hozzáadva!',
          confirmButtonColor: '#28a745'
        });
        this.chefForm.reset();
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Hiba történt',
          text: 'Kérjük próbáld újra később.',
          confirmButtonColor: '#28a745'
        });
      }
    });
  }
}
