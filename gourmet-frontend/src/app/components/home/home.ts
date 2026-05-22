import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  chefs: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';

    this.http.get<any[]>(url).subscribe(data => {
      this.chefs = data;
    });
  }
}
