import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';

type PolicyType = 'CONTACT' | 'PRIVACY' | 'TERMS';

interface PolicySectionIndex {
  readonly paragraphs: readonly number[];
}

const POLICY_SECTION_INDEXES: Record<PolicyType, readonly PolicySectionIndex[]> = {
  PRIVACY: [{ paragraphs: [0, 1] }, { paragraphs: [0] }, { paragraphs: [0] }, { paragraphs: [0] }],
  TERMS: [{ paragraphs: [0, 1] }, { paragraphs: [0, 1] }, { paragraphs: [0] }],
  CONTACT: [{ paragraphs: [0] }],
};

@Component({
  selector: 'th-policy-page',
  imports: [RouterLink, ThIconComponent, TranslatePipe],
  templateUrl: './policy-page.component.html',
  styleUrl: './policy-page.component.scss',
})
export class PolicyPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly policy: PolicyType =
    this.route.snapshot.data['policy'] === 'terms'
      ? 'TERMS'
      : this.route.snapshot.data['policy'] === 'contact'
        ? 'CONTACT'
        : 'PRIVACY';
  readonly sections = POLICY_SECTION_INDEXES[this.policy];
}
