import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-chef-list-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chef-list-admin.html',
  styleUrls: ['./chef-list-admin.css']
})
export class ChefListAdminComponent implements OnInit {

  chefs: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadChefs();
  }

  loadChefs() {
    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';

    this.http.get(url).subscribe(data => {
      this.loading = false;

      if (data) {
        this.chefs = Object.entries(data).map(([firebaseId, value]: any) => ({
          firebaseId,
          ...value
        }));
      }
    });
  }

  deleteChef(firebaseId: string) {
    Swal.fire({
      icon: 'warning',
      title: 'Biztosan törlöd?',
      text: 'A művelet nem visszavonható.',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#28a745',
      confirmButtonText: 'Törlés'
    }).then(result => {
      if (result.isConfirmed) {
        const url = `https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs/${firebaseId}.json`;

        this.http.delete(url).subscribe(() => {
          Swal.fire({
            icon: 'success',
            title: 'Séf törölve!',
            confirmButtonColor: '#28a745'
          });

          this.loadChefs();
        });
      }
    });
  }
}
