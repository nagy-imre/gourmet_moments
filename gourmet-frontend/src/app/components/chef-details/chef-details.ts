import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chef-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './chef-details.html',
  styleUrls: ['./chef-details.css']
})
export class ChefDetailsComponent implements OnInit {

  chef: any;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';

    this.http.get<any[]>(url).subscribe(data => {
      this.chef = data.find(c => c.id === id);
    });
  }
}
