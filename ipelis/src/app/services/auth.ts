import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private API_URL = 'http://127.0.0.1:5000/api';
  private TOKEN_KEY = 'token';
  private isBrowser: boolean;

  private usuarioSubject = new BehaviorSubject<any>(null);
  usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);

    // Al iniciar, intenta cargar perfil si hay token
    if (this.isBrowser && this.obtenerToken()) {
      this.obtenerPerfil().subscribe({
        next: (data) => this.usuarioSubject.next(data),
        error: () => this.cerrarSesion()
      });
    }
  }

  registrar(usuario: any): Observable<any> {
    return this.http.post(`${this.API_URL}/register`, usuario).pipe(
      tap((res: any) => {
        if (this.isBrowser && res.token) {
          localStorage.setItem(this.TOKEN_KEY, res.token);
          this.obtenerPerfil().subscribe((data) => this.usuarioSubject.next(data));
        }
      })
    );
  }

  iniciarSesion(email: string, password: string): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, { email, password }).pipe(
      tap((res: any) => {
        if (this.isBrowser && res.token) {
          localStorage.setItem(this.TOKEN_KEY, res.token);
          this.obtenerPerfil().subscribe((data) => this.usuarioSubject.next(data)); //  se actualiza automáticamente
        }
      })
    );
  }

  obtenerToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem(this.TOKEN_KEY);
  }

  cerrarSesion() {
    if (this.isBrowser) {
      localStorage.removeItem(this.TOKEN_KEY);
    }
    this.usuarioSubject.next(null);
  }

  estaLogueado(): boolean {
    return this.isBrowser && !!this.obtenerToken();
  }

  obtenerPerfil(): Observable<any> {
    const token = this.obtenerToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get(`${this.API_URL}/perfil`, { headers });
  }
}






