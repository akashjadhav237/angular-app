import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet,Profile, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-app');
  name = "akash"
  callMe() {
    alert("hello"+this.name)
  }
  count = 0;
  counter(){
    this.count++;
  }

  handleEvent(eventName: string){
    console.log(eventName)
  }

  sum(a:number,b:number):number{
    return a+b;
  }

  handleEvent2(event: PointerEvent | FocusEvent | MouseEvent){
    console.log(event)
  }

  btnDisabled=true;
  toggle(){
      this.btnDisabled=!this.btnDisabled;
    }

    hight = signal(10);
    width = signal(10);
    area = computed(()=> this.hight()*this.width());
    handleHight(){
      this.hight.set(this.hight()+10);
      //this.area = this.hight*this.width;
    }

    speed:Signal<number> = computed(()=> 10);
    users:WritableSignal<string[]> = signal(["akash","ram","shyam"]);

    handleData(){
      this.users.update(item => [...item, "sita"]);
      console.log(this.users());
    }

    show = signal(true);
    toggleShow(){
      this.show.set(!this.show());
    }

    status = signal('not started'); 
    lastName = signal('jadhav');

    userName = signal('Akash jadhav');

    get uName(){
      return this.userName();
    }
    set uName(key:string){
      this.userName.set(key);
    }
}
