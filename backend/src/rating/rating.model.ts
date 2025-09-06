import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from '../product/product.model';

@Entity()
export class Rating {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  count: number;
  @OneToMany(() => Product, (product) => product.rating)
  products: Product[];

  @Column('decimal', {
    precision: 2,
    scale: 1,
  })
  rate: number;
}
