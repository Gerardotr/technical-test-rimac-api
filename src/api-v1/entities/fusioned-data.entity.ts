import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('fusioned_data')
export class FusionedDataEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  character_name: string;

  @Column({ type: 'varchar', length: 500 })
  character_homeworld: string;

  @Column({ type: 'varchar', length: 50 })
  character_birth_year: string;

  @Column({ type: 'varchar', length: 50 })
  character_gender: string;

  @Column({ type: 'varchar', length: 50 })
  character_height: string;

  @Column({ type: 'varchar', length: 50 })
  character_mass: string;

  @Column({ type: 'varchar', length: 100 })
  character_hair_color: string;

  @Column({ type: 'varchar', length: 100 })
  character_skin_color: string;

  @Column({ type: 'varchar', length: 100 })
  character_eye_color: string;

  @Column({ type: 'varchar', length: 255 })
  planet_name: string;

  @Column({ type: 'varchar', length: 255 })
  planet_climate: string;

  @Column({ type: 'varchar', length: 255 })
  planet_terrain: string;

  @Column({ type: 'varchar', length: 100 })
  planet_population: string;

  @Column({ type: 'varchar', length: 100 })
  planet_diameter: string;

  @Column({ type: 'varchar', length: 100 })
  planet_rotation_period: string;

  @Column({ type: 'varchar', length: 100 })
  planet_orbital_period: string;

  @Column({ type: 'varchar', length: 100 })
  planet_gravity: string;

  @Column({ type: 'varchar', length: 100 })
  planet_surface_water: string;

  @Column({ type: 'varchar', length: 255 })
  weather_location: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  weather_temperature: number;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  weather_feels_like: number;

  @Column({ type: 'int' })
  weather_humidity: number;

  @Column({ type: 'int' })
  weather_pressure: number;

  @Column({ type: 'varchar', length: 255 })
  weather_description: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  weather_wind_speed: number;

  @Column({ type: 'int' })
  weather_visibility: number;

  @Column({ type: 'varchar', length: 10 })
  weather_country: string;

  @Column({ type: 'json', nullable: true })
  user_info: any;

  @Column({ type: 'varchar', length: 50, default: 'fusioned_data' })
  data_type: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
