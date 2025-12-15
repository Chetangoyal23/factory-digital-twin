import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    isAuthenticated = signal(false);
    currentUser = signal<{ name: string; role: string } | null>(null);

    constructor(private router: Router) {
        // Check local storage for persistent login
        const saved = localStorage.getItem('user_session');
        if (saved) {
            this.isAuthenticated.set(true);
            this.currentUser.set(JSON.parse(saved));
        }
    }

    login(username: string, role: string = 'Admin') {
        const user = { name: username, role };
        this.isAuthenticated.set(true);
        this.currentUser.set(user);
        localStorage.setItem('user_session', JSON.stringify(user));
        this.router.navigate(['/dashboard']);
    }

    logout() {
        this.isAuthenticated.set(false);
        this.currentUser.set(null);
        localStorage.removeItem('user_session');
        this.router.navigate(['/login']);
    }
}
