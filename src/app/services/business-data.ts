import { Injectable } from '@angular/core';
import jsonData from "../../assets/data/businesses.json";
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BusinessData {

  pageSize: number = 3;

  constructor(private http: HttpClient) {}

  getBusinesses(page: number) {
    let pageStart = (page - 1) * this.pageSize;
    let pageEnd = pageStart + this.pageSize;
    return jsonData.slice(pageStart, pageEnd);
  }

  getLastPageNumber() {
    return Math.ceil( jsonData.length / this.pageSize );
  }

  getBusiness(id: any) {
    let dataToReturn: any = [];
    jsonData.forEach( function(business) {
      if (business._id.$oid == id) {
        dataToReturn.push(business);
      }
    })
    return dataToReturn;
  }

  getLoremIpsum(paragraphs: number) {
    let API_KEY = "T/AbLVXhsFizQ5YCYVgwvA==kxqaHGWeLUqTVqfZ";
    return this.http.get<any>('https://api.api-ninjas.com/v1/loremipsum' +
      '?paragraphs=' + paragraphs, { headers: { 'X-Api-Key' : API_KEY}}
    ); 
  }

  getCurrentWeather(lat: number, lon: number) {
    let API_KEY = "d0b580da01539dde9dce996333c4b6a4";
    return this.http.get<any>('https://api.openweathermap.org/data/2.5/weather?lat=' +
      lat + '&lon=' + lon + '&units=metric&appid=' + API_KEY);
  }

  getTemperatureColour(temp: number) {
    if (temp < 5) return "#0000ff";
    else if (temp <= 12) return "#00ff00";
    else if (temp <= 17) return "#ffff00";
    else if (temp <= 25) return "#ff7f00";
    else return "#ff0000";
  }

  populateReviews() {
    let loremIpsum: string = "";
    let dummyReview: any = {};

    this.getLoremIpsum(1).subscribe( (response: any) => {
      loremIpsum = response.text;

    jsonData.forEach( function(business) {
      let numReviews = Math.floor( Math.random() * 10 );
      for (var i = 0; i < numReviews; i++) {
        let textSize = Math.floor( Math.random() * 290 + 10 );
        let textStart = Math.floor ( Math.random() + (loremIpsum.length - textSize));
        dummyReview = {
          'username' : 'User' + Math.floor(Math.random() * 9999 + 1),
          'comment' : loremIpsum.slice(textStart, textStart + textSize),
          'stars' : Math.floor(Math.random() * 5 + 1)
        };
        business['reviews'].push(dummyReview);
      }
    })
  })
}

postReview(id: string, review: any): Observable<any> {
  const payload = {
    username: review.username,
    comment: review.comment,
    stars: Number(review.stars)
  };

  return this.http.post(
    `http://localhost:5000/api/v1.0/businesses/${id}/reviews`,
    payload,
    {
      headers: {
        'Content-Type': 'application/json'  // ← THIS IS THE MISSING LINE!
      }
    }
  );
}
}
