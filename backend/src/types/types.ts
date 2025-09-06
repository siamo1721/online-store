export type IUser = {
  id: number;
  email: string;
};

export interface RequestWithUser extends Request {
  user: IUser;
}
