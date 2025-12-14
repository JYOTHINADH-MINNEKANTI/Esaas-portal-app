import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class SecurityPolicyService {

  policyMap: { [key: string]: boolean } = {};

  constructor(
    private readonly userService: UserService
  ) {
  }

  async isAllowResource(policyId: string) {
    if (!(policyId in this.policyMap)) {
      this.policyMap[policyId] = await firstValueFrom(this.userService.authorize(policyId));
    }
    return this.policyMap[policyId];
  }

  async canShowAllCollectionsPage(): Promise<boolean> {
    const policyId: string = 'ui.page.all-collection';
    return await this.isAllowResource(policyId);
  }

  async canShowInitialReviewPage(): Promise<boolean> {
    const policyId: string = 'ui.page.initial-review';
    return await this.isAllowResource(policyId);
  }


  async canShowQCReviewPage(): Promise<boolean> {
    const policyId: string = 'ui.page.qc-review';
    return await this.isAllowResource(policyId);
  }

  async canShowPrepPageActions(): Promise<boolean> {
    const policyId: string = 'ui.action.prep-page-actions';
    return await this.isAllowResource(policyId);
  }

  async canShowReviewPageActions(): Promise<boolean> {
    const policyId: string = 'ui.action.review-page-actions';
    return await this.isAllowResource(policyId);
  }
}
