import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-rent-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rent-list.html',
  styleUrls: ['./rent-list.css']
})
export class RentListComponent implements OnInit {

  rentals: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/rentals.json';

    this.http.get(url).subscribe(data => {
      this.loading = false;

      if (data) {
        this.rentals = Object.entries(data).map(([id, value]: any) => ({
          id,
          ...value
        }));
      }
    });
  }
}
