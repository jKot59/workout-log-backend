import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dataSource from '../data-source';
import { Equipment } from '../equipment/equipment.entity';

async function seed() {
  await dataSource.initialize();

  const repository = dataSource.getRepository(Equipment);

  const equipment = [{ name: 'band' }, { name: 'weight' }];

  for (const item of equipment) {
    const exists = await repository.findOneBy({ name: item.name });

    if (!exists) {
      await repository.save(item);
    }
  }

  await dataSource.destroy();

  console.log('Equipment seeded.');
}

seed().catch(console.error);
