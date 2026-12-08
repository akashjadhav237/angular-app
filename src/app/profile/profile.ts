import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';

@Component({
  imports: [CommonModule ],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  tasks= signal([{id:'1',title:'Team Lunch',completed:false}]);

  isLogin = signal(true);
   users= signal(["akash","ram","shyam"]);
   pColor='red';

   @Input() lastName:string | undefined
}
