// business.ts — FINAL, NO ERRORS VERSION
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WebService } from '../../services/web-service';
import { BusinessData } from '../../services/business-data';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-business',
 standalone: true,
 imports: [CommonModule, ReactiveFormsModule, GoogleMapsModule, GoogleMap],
 templateUrl: './business.html',
 styleUrl: './business.css'
})
export class Business implements OnInit {

  business: any = null;
  business_list: any[] = [];
  business_lat!: number;
  business_lng!: number;
  map_options: any = {};
  map_locations: any[] = [];
  loremIspum = '';
  temperature!: number;
  weather = '';
  weatherIconURL = '';
  temperatureColour = '';
  reviewForm: any;
  review_list: any;
  private geocoder!: google.maps.Geocoder;

  constructor(
    private route: ActivatedRoute,
    private webService: WebService,
    private businessData: BusinessData,
    private formBuilder: FormBuilder,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.reviewForm = this.formBuilder.group({
      username: ['', Validators.required],
      comment: ['', Validators.required],
      stars: [5, Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      console.error('No business ID in route!');
      return;
    }

    this.webService.getBusiness(id).subscribe({
      next: (business: any) => {
        this.business = business;
        this.business_list = [business];

        const address = business.address || `${business.town}, Northern Ireland`;

        // Load geocoding library and geocode
        google.maps.importLibrary('geocoding' as any).then(() => {
          this.geocoder = new google.maps.Geocoder();

          this.geocoder.geocode({ address }, (results, status) => {
            if (status === 'OK' && results && results.length > 0) {
              const loc = results[0].geometry.location;
              this.business_lat = loc.lat();
              this.business_lng = loc.lng();
            } else {
              console.warn('Geocoding failed, using fallback');
              this.business_lat = 54.5973;
              this.business_lng = -5.9301;
            }

            // Set map
            this.map_locations = [{ lat: this.business_lat, lng: this.business_lng }];
            this.map_options = {
              center: { lat: this.business_lat, lng: this.business_lng },
              zoom: 14
            };

            // Now load weather
            this.loadWeather();
          });
        }).catch(() => {
          // Fallback if library fails to load
          this.business_lat = 54.5973;
          this.business_lng = -5.9301;
          this.map_locations = [{ lat: this.business_lat, lng: this.business_lng }];
          this.map_options = { center: { lat: this.business_lat, lng: this.business_lng }, zoom: 14 };
          this.loadWeather();
        });

        // Load lorem ipsum
        this.businessData.getLoremIpsum(1).subscribe({
          next: (res: any) => {
            this.loremIspum = res?.text?.slice(0, 400) || 'No description.';
          }
        });
      },
      error: (err: HttpErrorResponse) => console.error('Business load failed:', err)
    });
  }

  private loadWeather(): void {
    this.businessData.getCurrentWeather(this.business_lat, this.business_lng).subscribe({
      next: (res: any) => {
        const w = res.weather[0];
        this.weather = w.description.charAt(0).toUpperCase() + w.description.slice(1);
        this.temperature = Math.round(res.main.temp);
        this.weatherIconURL = `https://openweathermap.org/img/wn/${w.icon}@4x.png`;
        this.temperatureColour = this.businessData.getTemperatureColour(this.temperature);
      },
      error: () => {
        this.weather = 'Weather unavailable';
      }
    });
    const id = this.route.snapshot.paramMap.get('id')!;  // ← ADD !
    this.webService.getReviews(id).subscribe(response => {  // ← ADD !
      this.review_list = response;
  });
  }

  onSubmit(): void {
  if (this.reviewForm.invalid) return;

  const id = this.route.snapshot.paramMap.get('id')!;  // ← ADD !

  this.webService.postReview(id, this.reviewForm.value).subscribe({
    next: () => {
      this.reviewForm.reset({ username: '', comment: '', stars: 5 });
      alert('Review submitted!');

      // Reload business to show new review
      this.webService.getBusiness(id!).subscribe(b => this.business = b);  // ← ADD !
    },
    error: (err: HttpErrorResponse) => {
      console.error('Review failed:', err);
      alert('Failed to submit review');
    }
  });
}

  isInvalid(controlName: string): boolean {
    const control = this.reviewForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  isIncomplete(): boolean {
    return this.reviewForm.invalid;
  }

  trackByReviewId(index: number, review: any): any {
    return review._id || index;
  }
}