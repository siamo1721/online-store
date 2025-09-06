import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Cart } from '../cart/cart.model';
import { Favorite } from '../favorite/favorite.model';
import { Address } from '../address/address.model';
import { Order } from '../order/order.model';
import { RefreshToken } from '../token/refresh.token.model';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column('text')
  firstname: string;
  @Column('text')
  lastname: string;
  @Column()
  email: string;
  @Column()
  password: string;
  @Column()
  isValidEmail: boolean;
  @OneToOne(() => RefreshToken, (refreshToken) => refreshToken.user)
  refreshToken: RefreshToken;
  @OneToMany(() => Cart, (cart) => cart.user, {})
  cart: Cart[];
  @OneToMany(() => Favorite, (favorite) => favorite.user, {})
  favorite: Favorite[];
  @OneToOne(() => Address, (address) => address.user, { nullable: true })
  @JoinColumn({ name: 'address_id' })
  address: Address;
  @OneToMany(() => Order, (order) => order.user, {})
  order: Order;
}
