import type { ServerMember as APIServerMember } from '@chaty-app/proto/web-plain/service/v1/server_members_db';
import type { HydratedServerMember } from '../hydration'
import { type MemberCompositeKey, ServerMember } from '../models'
import { ClassCollection } from './collection'

export class ServerMemberCollection extends ClassCollection<ServerMember, HydratedServerMember> {
  /**
   * Check if member exists by composite key
   * @param id Id
   * @returns Whether it exists
   */
  hasByKey(id: MemberCompositeKey): boolean {
    return super.has(id.server + id.user)
  }

  /**
   * Get member by composite key
   * @param id Id
   * @returns Member
   */
  getByKey(id: MemberCompositeKey): ServerMember | undefined {
    return super.get(id.server + id.user)
  }

  /**
   * Get or create
   * @param id Id
   * @param data Data
   */
  getOrCreate(id: string, data: APIServerMember): ServerMember {
    if (this.has(id) && !this.isPartial(id)) {
      return this.get(id)!;
    } else {
      const instance = new ServerMember(this, { server: data.serverId, user: data.userId });
      this.create(id, "channel", instance, this.client, data);
      return instance;
    }
  }
}
