import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from '../category/category.model';
import { Rating } from '../rating/rating.model';
import { Favorite } from '../favorite/favorite.model';
import { Cart } from '../cart/cart.model';
import { OrderItem } from '../order/order-item.model';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  title: string;
  @Column('numeric', { precision: 10, scale: 2 })
  price: number;
  @Column('text')
  description: string;
  @Column('text')
  image: string;

  @Column()
  quantity: number;
  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @ManyToOne(() => Rating, (rating) => rating.products, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'rating_id' })
  rating: Rating;

  @OneToMany(() => Favorite, (favorite) => favorite.product, {})
  favorite: Favorite[];

  @OneToMany(() => Cart, (cart) => cart.product, {})
  cart: Cart[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.product, {})
  orderItem: OrderItem[];
}
