import { DurableObject } from "cloudflare:workers";

// One global object keeps a strict running total of estimated Anthropic
// spend per UTC day. Requests reserve their worst-case cost up front, so the
// daily budget can't be overshot even under a burst.
export class AiBudget extends DurableObject {
  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env);
    ctx.storage.sql.exec(
      "CREATE TABLE IF NOT EXISTS spend (day TEXT PRIMARY KEY, micros INTEGER NOT NULL)"
    );
  }

  reserve(micros: number, limitMicros: number): { ok: boolean; usedMicros: number } {
    const day = new Date().toISOString().slice(0, 10);
    const row = this.ctx.storage.sql
      .exec<{ micros: number }>("SELECT micros FROM spend WHERE day = ?", day)
      .toArray()[0];
    const used = row?.micros ?? 0;
    if (used + micros > limitMicros) return { ok: false, usedMicros: used };
    this.ctx.storage.sql.exec(
      "INSERT INTO spend (day, micros) VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET micros = micros + excluded.micros",
      day,
      micros
    );
    this.ctx.storage.sql.exec("DELETE FROM spend WHERE day < ?", day);
    return { ok: true, usedMicros: used + micros };
  }
}
