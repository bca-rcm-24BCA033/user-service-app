import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../services/user';

@Component({

 selector:'app-user',

 standalone:true,

 imports:[
  CommonModule,
  FormsModule
 ],

 templateUrl:'./user.html',

 styleUrls:['./user.css']

})

export class User implements OnInit {

 users:any[]=[];

 filteredUsers:any[]=[];

 search='';

 loading=true;

 constructor(
  private userService:UserService
 ){}

 ngOnInit(){

  this.userService
  .getUsers()
  .subscribe(data=>{

   this.users=data;

   this.filteredUsers=data;

   this.loading=false;

  });

 }

 filterUsers(){

  this.filteredUsers=

  this.users.filter(user=>

   user.name
   .toLowerCase()
   .includes(
    this.search.toLowerCase()
   )

  );

 }

}