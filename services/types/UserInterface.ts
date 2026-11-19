import { MediaInterface } from ".";

export interface UserInterface {
  id: number;
  name: string;
  email: string;
}
export interface AuthInterface {
  data: { token: string } & UserInterface;
}

export interface UserSummaryInterface {
  id: number;
  full_name: string;
  media: {
    avatar: MediaInterface;
  };
}
