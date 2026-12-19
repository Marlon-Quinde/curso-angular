import { Injectable, inject } from '@angular/core';
import { ILoginUser } from '../interfaces/ILoginUser.interface';
import { HttpClient } from '@angular/common/http';
import { IHTTPAPIResponse } from '@shared/interfaces/IHTTPAPIResponse.interface';
import { ILoginUserResponse } from '../interfaces/ILoginUserResponse.interface';
import { environment } from '../../../environments/environments';
import { Observable } from 'rxjs';

export interface RegisteredUser {
  name: string;
  email: string;
  password: string;
}

const USERS_KEY = 'bootcamp_registered_users';
const INITIAL_USER: RegisteredUser = {
  name: 'Usuario inicial',
  email: 'test@test.com',
  password: '12345678',
};

@Injectable({
  providedIn: 'root',
})
export class AuthUsersService {

  private readonly _http = inject(HttpClient);
  private readonly _baseUrl = environment.apiUrl;

  constructor() {
    this.ensureInitialUser();
  }

  register(user: RegisteredUser): boolean {
    const users = this.getUsers();
    const exists = users.some((item) => item.email.toLowerCase() === user.email.toLowerCase());

    if (exists) {
      return false;
    }

    users.push(user);
    this.saveUsers(users);
    return true;
  }

  validateLogin(email: string, password: string): boolean {
    return this.getUsers().some(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password,
    );
  }

  private ensureInitialUser(): void {
    const users = this.getUsers();
    const hasInitialUser = users.some(
      (user) => user.email.toLowerCase() === INITIAL_USER.email,
    );

    if (!hasInitialUser) {
      users.unshift(INITIAL_USER);
      this.saveUsers(users);
    }
  }

  private getUsers(): RegisteredUser[] {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as RegisteredUser[];
    } catch {
      return [];
    }
  }

  private saveUsers(users: RegisteredUser[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  login(payload: ILoginUser): Observable<IHTTPAPIResponse<ILoginUserResponse>> {
    const url: string = `${this._baseUrl}/User/LoginUser`;
    return this._http.post<IHTTPAPIResponse<ILoginUserResponse>>(url, payload);
  }
}
