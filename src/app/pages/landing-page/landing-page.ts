import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

      todos:any=[
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  }]

      isStatus:boolean=true
      //Dependency Injection -  constructor(access specifier var:className)
      constructor(private route:Router){}

      //1 string interpolation (ts->html)
     dataBinding:string ="Angular basics"
     version:Number=20

     //2 property Binding (ts->html)
     imgUrl:string="https://freepngdesign.com/content/uploads/images/p-1698-1-angular-logo-png-transparent-logo-214688437269.png"

     btnclick(){
      // alert("Welcome")
      this.route.navigateByUrl('/login')
     }

     getDetails(event:any){
      console.log(event.target.value);
     }

     getName(name:any){
      console.log(name.value);
     }

    }
