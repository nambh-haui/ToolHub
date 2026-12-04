import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';

interface PolicySection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

interface PolicyContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly introduction: string;
  readonly sections: readonly PolicySection[];
}

const POLICY_CONTENT: Record<'contact' | 'privacy' | 'terms', PolicyContent> = {
  privacy: {
    eyebrow: 'ToolHub · Quyền riêng tư',
    title: 'Chính sách quyền riêng tư',
    introduction:
      'ToolHub đang ở giai đoạn MVP. Chính sách này mô tả cách phiên bản hiện tại xử lý dữ liệu.',
    sections: [
      {
        heading: 'Dữ liệu bạn nhập',
        paragraphs: [
          'JSON Formatter xử lý nội dung hoàn toàn trong trình duyệt. ToolHub không gửi hoặc lưu nội dung JSON trên máy chủ.',
          'Các công cụ chưa phát hành được đánh dấu “Đang phát triển” và chưa nhận dữ liệu đầu vào.',
        ],
      },
      {
        heading: 'Tùy chọn giao diện',
        paragraphs: [
          'Chế độ sáng, tối hoặc theo thiết bị được lưu trong local storage của trình duyệt với khóa th.theme.mode. Đây là tùy chọn giao diện duy nhất được lưu trong phiên bản hiện tại.',
        ],
      },
      {
        heading: 'Phân tích và cookie',
        paragraphs: [
          'Phiên bản MVP hiện chưa tích hợp analytics, quảng cáo, tài khoản hoặc cookie theo dõi.',
        ],
      },
      {
        heading: 'Liên hệ',
        paragraphs: [
          'Thông tin liên hệ chính thức sẽ được bổ sung trước khi website phát hành rộng rãi.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'ToolHub · Điều khoản',
    title: 'Điều khoản sử dụng',
    introduction: 'Khi sử dụng ToolHub, bạn đồng ý với các nguyên tắc sử dụng cơ bản dưới đây.',
    sections: [
      {
        heading: 'Cách sử dụng công cụ',
        paragraphs: [
          'Bạn chịu trách nhiệm với dữ liệu mình nhập và kết quả do công cụ tạo ra. Hãy kiểm tra kết quả trước khi dùng cho công việc quan trọng.',
          'Không sử dụng ToolHub cho mục đích trái pháp luật hoặc xâm phạm quyền của người khác.',
        ],
      },
      {
        heading: 'Tính sẵn sàng',
        paragraphs: [
          'ToolHub đang được phát triển. Công cụ có thể được cập nhật, tạm ngừng hoặc thay đổi mà không đảm bảo tính liên tục.',
          'Các công cụ có nhãn “Đang phát triển” chưa sẵn sàng để sử dụng.',
        ],
      },
      {
        heading: 'Liên hệ',
        paragraphs: [
          'Thông tin liên hệ chính thức sẽ được bổ sung trước khi website phát hành rộng rãi.',
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'ToolHub · Liên hệ',
    title: 'Liên hệ',
    introduction:
      'ToolHub đang trong giai đoạn khởi tạo. Kênh liên hệ chính thức sẽ được cập nhật khi thông tin phát hành được chốt.',
    sections: [
      {
        heading: 'Góp ý về công cụ',
        paragraphs: [
          'Các công cụ đang phát triển sẽ được bổ sung dần. Thông tin liên hệ hỗ trợ sẽ xuất hiện tại đây trước khi phát hành rộng rãi.',
        ],
      },
    ],
  },
};

@Component({
  selector: 'th-policy-page',
  imports: [RouterLink, ThIconComponent],
  templateUrl: './policy-page.component.html',
  styleUrl: './policy-page.component.scss',
})
export class PolicyPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly content =
    POLICY_CONTENT[
      this.route.snapshot.data['policy'] === 'terms'
        ? 'terms'
        : this.route.snapshot.data['policy'] === 'contact'
          ? 'contact'
          : 'privacy'
    ];
}
