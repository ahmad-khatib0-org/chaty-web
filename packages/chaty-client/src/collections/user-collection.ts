import type { APIUser } from '@chaty-app/proto/web/service/v1/users_pb'

import type { Client } from '../client'
import type { HydratedUser } from '../hydration'
import { User } from '../models'
import { ClassCollection } from './collection'

export class UserCollection extends ClassCollection<User, HydratedUser> {
  constructor(client: Client) {
    super(client)
  }

  /**
   * Get or create
   * @param id Id
   * @param data Data
   */
  getOrCreate(id: string, data: APIUser): User {
    if (this.has(id) && !this.isPartial(id)) {
      return this.get(id)!;
    } else {
      const instance = new User(this, id);
      this.create(id, "user", instance, this.client, data);
      return instance;
    }
  }

}
