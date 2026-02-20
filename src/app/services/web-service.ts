// web-service.ts — FIXED VERSION
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebService {
  private apiUrl = 'http://localhost:5000/api/v1.0/allbusinesses';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getBusinesses(page?: number): Observable<any> {
    // If page is provided and API supports it, add as query param
    // Otherwise just get all businesses
    const url = page ? `${this.apiUrl}?page=${page}` : this.apiUrl;
    return this.http.get<any>(url);
  }

  getBusiness(id: string) {
    return this.http.get<any>(`http://localhost:5000/api/v1.0/businesses/${id}`);
  }

  getReviews(id: string) {
    return this.http.get<any>(`http://localhost:5000/api/v1.0/businesses/${id}/reviews`);
  }

  postReview(id: string, review: any) {
    const payload = {
      username: review.username,
      comment: review.comment,
      stars: Number(review.stars)
    };

    return this.authService.getAccessTokenSilently().pipe(
      switchMap(token => {
        const headers = new HttpHeaders({
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        });

        return this.http.post(
          `http://localhost:5000/api/v1.0/businesses/${id}/reviews`,
          payload,
          { headers }
        );
      })
    );
  }
}