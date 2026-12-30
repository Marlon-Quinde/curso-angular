import { Injectable, inject } from '@angular/core';
import { ILoginUser } from '../interfaces/ILoginUser.interface';
import { HttpClient } from '@angular/common/http';
import { IHTTPAPIResponse } from '@shared/interfaces/IHTTPAPIResponse.interface';
import { ILoginUserResponse } from '../interfaces/ILoginUserResponse.interface';
import { environment } from '../../../environments/environments';
import { Observable } from 'rxjs';
import { ICreateUser } from '../interfaces/ICreateUser.interface';
import { IResetPasswordUser } from '../interfaces/IResetPasswordUser.interface';
import { ISendResetPasswordUser } from '../interfaces/ISendResetPasswordUser.interface';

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

/** Servicio que gestiona la autenticación y el registro de usuarios con la API. */
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly _http = inject(HttpClient);
  private readonly _baseUrl = environment.apiUrl;

  /** Envía las credenciales a la API para iniciar sesión. */
  login(payload: ILoginUser): Observable<IHTTPAPIResponse<ILoginUserResponse>> {
    const url: string = `${this._baseUrl}/User/LoginUser`;
    return this._http.post<IHTTPAPIResponse<ILoginUserResponse>>(url, payload);
  }

  /** Envía a la API los datos de un nuevo usuario para registrarlo. */
  createUser(payload: ICreateUser): Observable<IHTTPAPIResponse<string>> {
    const url: string = `${this._baseUrl}/User/CreateUser`;
    return this._http.post<IHTTPAPIResponse<string>>(url, payload);
  }

  sendResetPasswordUser(payload: ISendResetPasswordUser): Observable<IHTTPAPIResponse<null>> {
    const url: string = `${this._baseUrl}/User/SendResetPasswordUser`;
    return this._http.post<IHTTPAPIResponse<null>>(url, payload);
  }
  resetPasswordUser(payload: IResetPasswordUser): Observable<IHTTPAPIResponse<string>> {
    const url: string = `${this._baseUrl}/User/ResetPasswordUser`;
    return this._http.post<IHTTPAPIResponse<string>>(url, payload);
  }
}
