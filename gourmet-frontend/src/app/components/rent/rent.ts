import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-rent',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rent.html',
  styleUrls: ['./rent.css']
})
export class RentComponent implements OnInit {

  rentForm: any;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.rentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      chef: ['', Validators.required],
      date: ['', Validators.required],
      message: ['']
    });
  }

  submit() {
    if (this.rentForm.invalid) {
      this.rentForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Ellenőrizd a kitöltött adatokat.',
        text: 'Úgy tűnik, hogy néhány mező hibás vagy hiányzik.',
        confirmButtonColor: '#ff8e8e'
      });

      return;
    }

    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/rentals.json';

    this.http.post(url, this.rentForm.value).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Sikeres bérlés!',
          text: 'Hamarosan felvesszük Önnel a kapcsolatot.',
          confirmButtonColor: '#baffb0'
        });
        this.rentForm.reset();
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Hiba történt',
          text: 'Kérjük próbáld újra később.',
          confirmButtonColor: '#ff8e8e'
        });
      }
    });
  }
}
