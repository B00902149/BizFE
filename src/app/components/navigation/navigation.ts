import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Authbutton } from '../authbutton/authbutton';
import { Authuser } from '../authuser/authuser';

@Component({
  selector: 'app-navigation',
  imports: [RouterModule, Authbutton, Authuser],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {

}
