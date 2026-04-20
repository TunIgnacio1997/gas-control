import { api } from 'src/boot/axios';

export const loginRequest = async (username: string, password: string) => {
  return api.post('/login', {
    usuario: username,
    contrasenia: password,
  });
};
