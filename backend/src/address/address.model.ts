import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../user/user.model';

@Entity()
export class Address {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  city: string;
  @Column()
  street: string;
  @Column()
  house: number;
  @Column()
  floor: number;
  @Column()
  room: number;
  @OneToOne(() => User, (user) => user.address, {})
  user: User;
}
