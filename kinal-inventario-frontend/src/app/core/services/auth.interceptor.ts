import { HttpInterceptorFn } from "@angular/common/http";

// Interceptor DESACTIVADO - permite todas las peticiones sin autenticación
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Simplemente pasa la petición sin modificar
  return next(req);
};