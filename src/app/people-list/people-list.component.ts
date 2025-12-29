import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {

  people = [
    { id: 1, name: 'Ram' },
    { id: 2, name: 'Sita' },
    { id: 3, name: 'Arjun' }
  ];

  constructor() { }

  ngOnInit() {
  }

  deletePerson(id: number) {
    this.people = this.people.filter(p => p.id !== id);
  }

}
