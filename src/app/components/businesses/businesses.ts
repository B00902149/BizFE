// businesses.ts — FIXED VERSION WITH PAGINATION
import { Component, OnInit } from '@angular/core';
import { WebService } from '../../services/web-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-businesses',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './businesses.html',
  styleUrl: './businesses.css'
})
export class Businesses implements OnInit {

  business_list: any[] = [];
  currentPage: number = 1;
  totalPages: number = 1;
  totalBusinesses: number = 0;
  pageSize: number = 6;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private webService: WebService) {}

  ngOnInit(): void {
    const savedPage = sessionStorage.getItem('page');
    this.currentPage = savedPage ? Number(savedPage) : 1;

    this.loadBusinesses(this.currentPage);
  }

  loadBusinesses(page: number): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.webService.getBusinesses(page).subscribe({
      next: (response: any) => {
        // Handle different response formats
        if (Array.isArray(response)) {
          // Direct array response - paginate client-side
          this.business_list = this.paginateArray(response, page, this.pageSize);
          this.totalBusinesses = response.length;
          this.totalPages = Math.ceil(response.length / this.pageSize);
          this.currentPage = page;
        } else if (response && response.businesses) {
          // Server-side pagination
          this.business_list = response.businesses || [];
          this.currentPage = response.thisPage ?? page;
          this.totalPages = response.totalPages ?? 1;
          this.totalBusinesses = response.totalBusinesses ?? 0;
        } else {
          console.error('Unexpected response format:', response);
          this.business_list = [];
        }
        
        this.isLoading = false;
        
        if (this.currentPage !== undefined && this.currentPage !== null) {
          sessionStorage.setItem('page', this.currentPage.toString());
        }
      },
      error: (err) => {
        console.error('API Error:', err);
        this.errorMessage = `Failed to load businesses: ${err.message || 'Unknown error'}`;
        this.business_list = [];
        this.isLoading = false;
      }
    });
  }

  paginateArray(array: any[], page: number, pageSize: number): any[] {
    const startIndex = (page - 1) * pageSize;
    return array.slice(startIndex, startIndex + pageSize);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.loadBusinesses(this.currentPage - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadBusinesses(this.currentPage + 1);
    }
  }

  get hasPrevious(): boolean {
    return this.currentPage > 1;
  }

  get hasNext(): boolean {
    return this.currentPage < this.totalPages;
  }
}