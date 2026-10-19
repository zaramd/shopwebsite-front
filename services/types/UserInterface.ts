export interface UserInterface {
  id: number;
  name: string;
  email: string;
}
export interface AuthInterface {
  data: { token: string } & UserInterface;
}
