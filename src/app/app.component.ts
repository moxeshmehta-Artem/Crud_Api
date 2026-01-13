import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsersService } from './service/users.service';
import { User } from './Interfaces/User';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  selectedUser: User = {
  id: '',
  name: '',
  age: 0,
  email: ''
};
  isEditMode = false;
  users:User[]=[];
  constructor(private userService : UsersService)
  {

  }
  addUser(user: User) {
  this.userService.saveUsers(user).subscribe((data:User)=>
  {
    console.log(data);
    if(data)
    {
      this.getUser();
    }
  })
}
getUser()
{
  this.userService.getUsers().subscribe((data:any)=>{
      this.users=data;
      console.log(this.users);
    })
}
deleteUser(id:string)
{
  this.userService.deleteuser(id).subscribe((data:User)=>
  {
    console.log(data);
    if(data)
    {
      this.getUser();
    }
  })
}
  editUser(user:User)
{
   this.selectedUser = { ...user }; 
  this.isEditMode = true;
}
updateUser() {
  this.userService
    .editUser(this.selectedUser.id, this.selectedUser)
    .subscribe(() => {
      this.getUser();
      this.resetForm();
    });
}
resetForm() {
  this.selectedUser = { id: '', name: '', age: 0, email: '' };
  this.isEditMode = false;
}

  ngOnInit()
  {
    this.getUser();
  }
}
