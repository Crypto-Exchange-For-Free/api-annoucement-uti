import { Global, Injectable } from '@nestjs/common';
import config from 'config';
import nodeVault from 'node-vault';
import { Totp } from './totp.interface';

@Injectable()
export class TotpService {
  private vault: ReturnType<typeof nodeVault>;

  constructor() {
    this.vault = nodeVault({
      endpoint: config.get<string>('vault.address').trim(),
      token: config.get<string>('vault.token').trim(),
    });
  }

  getTotp(uid: string) {
    return this.vault.read(
      `totp/code/${config.get<string>('vault.app_name').trim()}_${uid}`,
    ) as unknown as Promise<Totp>;
  }
}
