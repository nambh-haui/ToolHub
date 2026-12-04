import { Component, input } from '@angular/core';
import {
  LucideArrowRight,
  LucideArrowUpRight,
  LucideBinary,
  LucideBraces,
  LucideCheck,
  LucideChevronDown,
  LucideCircleDollarSign,
  LucideCodeXml,
  LucideCopy,
  LucideFileCode,
  LucideFileImage,
  LucideFiles,
  LucideHouse,
  LucideImage,
  LucideMaximize,
  LucideMenu,
  LucideMoon,
  LucideMonitor,
  LucidePalette,
  LucideQrCode,
  LucideRegex,
  LucideRepeat2,
  LucideScissors,
  LucideSearch,
  LucideSettings2,
  LucideShieldCheck,
  LucideShrink,
  LucideSparkles,
  LucideSun,
  LucideWandSparkles,
  LucideWallet,
  LucideWrench,
  LucideX,
} from '@lucide/angular';

export type ThIconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'binary'
  | 'braces'
  | 'check'
  | 'chevron-down'
  | 'circle-dollar-sign'
  | 'code'
  | 'copy'
  | 'file-code'
  | 'file-image'
  | 'files'
  | 'house'
  | 'image'
  | 'maximize'
  | 'menu'
  | 'moon'
  | 'monitor'
  | 'palette'
  | 'qr-code'
  | 'regex'
  | 'repeat'
  | 'scissors'
  | 'search'
  | 'settings'
  | 'shield-check'
  | 'shrink'
  | 'sparkles'
  | 'sun'
  | 'wand'
  | 'wallet'
  | 'wrench'
  | 'x';

@Component({
  selector: 'th-icon',
  imports: [
    LucideArrowRight,
    LucideArrowUpRight,
    LucideBinary,
    LucideBraces,
    LucideCheck,
    LucideChevronDown,
    LucideCircleDollarSign,
    LucideCodeXml,
    LucideCopy,
    LucideFileCode,
    LucideFileImage,
    LucideFiles,
    LucideHouse,
    LucideImage,
    LucideMaximize,
    LucideMenu,
    LucideMoon,
    LucideMonitor,
    LucidePalette,
    LucideQrCode,
    LucideRegex,
    LucideRepeat2,
    LucideScissors,
    LucideSearch,
    LucideSettings2,
    LucideShieldCheck,
    LucideShrink,
    LucideSparkles,
    LucideSun,
    LucideWandSparkles,
    LucideWallet,
    LucideWrench,
    LucideX,
  ],
  templateUrl: './th-icon.component.html',
  styleUrl: './th-icon.component.scss',
})
export class ThIconComponent {
  readonly name = input<ThIconName>('sparkles');
  readonly size = input<number | string>(20);
}
