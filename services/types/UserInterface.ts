import { MediaInterface } from ".";

export interface UserInterface {
  id: number;
  name: string;
  email: string;
}
export interface MobileCheckInterface {
  data: {
    mobile_number: number;
  };
}
export interface CodeCheckInterface {
  data: {
    access_token: string;
  };
}

export interface UserSummaryInterface {
  id: number;
  full_name: string;
  media: {
    avatar: MediaInterface;
  };
}
