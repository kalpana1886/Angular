

import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  @Output() logoutEvent = new EventEmitter<void>();

  selectedCategory: 'veg' | 'nonveg' | null = null;

  menu = [
    {
      id: 1,
      name: 'Burger',
      price: 120,
      category: 'nonveg',
      img: 'https://images.unsplash.com/photo-1550547660-d9450f859349'
    },
    {
      id: 2,
      name: 'Pizza',
      price: 250,
      category: 'veg',
      img: 'https://i.imgur.com/eTmWoAN.jpg'
    },
    {
      id: 3,
      name: 'Biryani',
      price: 200,
      category: 'nonveg',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSad7UvYeKr4eql2U3lGcPoY8aRgHYS4kUKnQ&s'
    },
    {
      id: 4,
      name: 'Pasta',
      price: 180,
      category: 'veg',
      img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e'
    }
  ];

  cart: any[] = [];

  selectCategory(type: 'veg' | 'nonveg') {
    this.selectedCategory = type;
  }

  get filteredMenu() {
    return this.menu.filter(item => item.category === this.selectedCategory);
  }

  addToCart(item: any) {
    const found = this.cart.find(c => c.id === item.id);
    if (found) found.qty++;
    else this.cart.push({ ...item, qty: 1 });
  }

  increaseQty(i: number) {
    this.cart[i].qty++;
  }

  decreaseQty(i: number) {
    if (this.cart[i].qty > 1) this.cart[i].qty--;
  }

  remove(i: number) {
    this.cart.splice(i, 1);
  }

  getTotal() {
    return this.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  logout() {
    this.logoutEvent.emit();
  }
}
