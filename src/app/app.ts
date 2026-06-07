import { Component } from '@angular/core';
import { User } from './user/user';

@Component({

 selector:'app-root',

 standalone:true,

 imports:[User],

 templateUrl:'./app.html'

})

export class App {}