import { Injectable } from "@nestjs/common";
import { RedisService } from "./redis.service";

@Injectable()
export class RateLimitService {
  constructor(private readonly redis: RedisService) {}

  async hit(bucket: string, limit: number): Promise<boolean> {
    const count = await this.redis.incr(`rl:${bucket}`);
    return count <= limit;
  }
}
