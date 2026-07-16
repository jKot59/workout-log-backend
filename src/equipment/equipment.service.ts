import { Injectable } from '@nestjs/common';

@Injectable()
export class EquipmentService {
  constructor() {}

  getEquipmentList() {
    return [
      { id: '1', name: 'band' },
      { id: '2', name: 'weight' },
    ];
  }
}
