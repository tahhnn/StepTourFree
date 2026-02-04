# 🎯 StepTour - Thư viện Step-by-Step Guide

Thư viện JavaScript nhẹ và mạnh mẽ để tạo hướng dẫn từng bước (step-by-step tour) cho người dùng.

## ✨ Tính năng

- ✅ **Không phụ thuộc**: Vanilla JavaScript, không cần thư viện bên ngoài
- 🎨 **Tùy chỉnh cao**: Màu sắc, vị trí, padding, animation
- 📱 **Responsive**: Tự động điều chỉnh vị trí tooltip
- ⚡ **Hiệu suất cao**: Smooth animations và transitions
- 🌍 **Đa ngôn ngữ**: Dễ dàng tùy chỉnh ngôn ngữ
- 🎯 **Auto-scroll**: Tự động cuộn đến element được highlight

## 🚀 Cài đặt

### Cách 1: Nhúng trực tiếp

```html
<script src="step-tour.js"></script>
```

### Cách 2: ES6 Module

```javascript
import StepTour from './step-tour.js';
```

## 📖 Sử dụng cơ bản

```javascript
// Khởi tạo tour
const tour = new StepTour({
  steps: [
    {
      element: '#welcome-section',
      title: 'Chào mừng!',
      content: 'Đây là phần giới thiệu của trang web',
      position: 'bottom'
    },
    {
      element: '#features',
      title: 'Tính năng',
      content: 'Khám phá các tính năng tuyệt vời của chúng tôi',
      position: 'top'
    },
    {
      element: '#contact-form',
      title: 'Liên hệ',
      content: 'Điền form này để liên hệ với chúng tôi',
      position: 'right'
    }
  ],
  onComplete: () => {
    console.log('Tour hoàn thành!');
  }
});

// Bắt đầu tour
tour.start();
```

## ⚙️ Cấu hình

### Options

| Tùy chọn | Kiểu | Mặc định | Mô tả |
|----------|------|----------|-------|
| `steps` | Array | `[]` | Mảng các bước hướng dẫn |
| `overlayColor` | String | `'rgba(0,0,0,0.7)'` | Màu overlay |
| `highlightPadding` | Number | `10` | Padding xung quanh element được highlight |
| `tooltipOffset` | Number | `10` | Khoảng cách tooltip đến element |
| `showSkipButton` | Boolean | `true` | Hiển thị nút "Bỏ qua" |
| `showProgress` | Boolean | `true` | Hiển thị tiến trình (Bước x/y) |
| `scrollBehavior` | String | `'smooth'` | Hành vi scroll (`'smooth'` hoặc `'auto'`) |
| `animation` | Boolean | `true` | Bật/tắt animation |

### Callbacks

| Callback | Tham số | Mô tả |
|----------|---------|-------|
| `onComplete` | - | Được gọi khi hoàn thành tour |
| `onSkip` | - | Được gọi khi bỏ qua tour |
| `onNext` | `stepIndex` | Được gọi khi chuyển sang bước tiếp theo |
| `onPrev` | `stepIndex` | Được gọi khi quay lại bước trước |

### Step Object

```javascript
{
  element: '#selector',      // CSS selector của element
  title: 'Tiêu đề',          // Tiêu đề tooltip (tùy chọn)
  content: 'Nội dung',       // Nội dung hướng dẫn
  position: 'bottom'         // Vị trí tooltip: 'top', 'bottom', 'left', 'right'
}
```

## 📋 Ví dụ nâng cao

### Ví dụ 1: Tour đơn giản

```javascript
const simpleTour = new StepTour({
  steps: [
    {
      element: '#header',
      content: 'Đây là header của trang',
      position: 'bottom'
    }
  ]
});

simpleTour.start();
```

### Ví dụ 2: Tour với đầy đủ callbacks

```javascript
const advancedTour = new StepTour({
  steps: [
    { element: '#step1', title: 'Bước 1', content: 'Nội dung 1', position: 'bottom' },
    { element: '#step2', title: 'Bước 2', content: 'Nội dung 2', position: 'right' },
    { element: '#step3', title: 'Bước 3', content: 'Nội dung 3', position: 'top' }
  ],
  overlayColor: 'rgba(0, 0, 0, 0.8)',
  highlightPadding: 15,
  onComplete: () => {
    // Lưu trạng thái đã hoàn thành tour
    localStorage.setItem('tourCompleted', 'true');
    alert('Cảm ơn bạn đã hoàn thành tour!');
  },
  onSkip: () => {
    console.log('User đã bỏ qua tour');
  },
  onNext: (stepIndex) => {
    console.log(`Đang ở bước ${stepIndex + 1}`);
    // Track analytics
    // gtag('event', 'tour_step', { step: stepIndex + 1 });
  },
  onPrev: (stepIndex) => {
    console.log(`Quay lại bước ${stepIndex + 1}`);
  }
});

advancedTour.start();
```

### Ví dụ 3: Chỉ chạy tour lần đầu

```javascript
// Chỉ hiển thị tour cho người dùng lần đầu
if (!localStorage.getItem('tourCompleted')) {
  const firstTimeTour = new StepTour({
    steps: [...],
    onComplete: () => {
      localStorage.setItem('tourCompleted', 'true');
    }
  });
  
  firstTimeTour.start();
}
```

### Ví dụ 4: Thêm bước động

```javascript
const dynamicTour = new StepTour({
  steps: [
    { element: '#intro', content: 'Giới thiệu' }
  ]
});

// Thêm các bước mới
dynamicTour.addSteps([
  { element: '#feature1', content: 'Tính năng 1' },
  { element: '#feature2', content: 'Tính năng 2' }
]);

dynamicTour.start();
```

## 🎨 Tùy chỉnh CSS

Bạn có thể override CSS classes sau:

```css
/* Overlay */
.step-tour-overlay {
  /* Custom styles */
}

/* Highlight box */
.step-tour-highlight {
  border-color: #your-color !important;
}

/* Tooltip */
.step-tour-tooltip {
  font-family: 'Your Font', sans-serif;
  /* Custom styles */
}
```

## 🔧 API Methods

### `start()`
Bắt đầu tour từ bước đầu tiên

```javascript
tour.start();
```

### `next()`
Chuyển đến bước tiếp theo

```javascript
tour.next();
```

### `prev()`
Quay lại bước trước

```javascript
tour.prev();
```

### `skip()`
Bỏ qua tour

```javascript
tour.skip();
```

### `reset()`
Reset tour về bước đầu tiên

```javascript
tour.reset();
```

### `addSteps(steps)`
Thêm các bước mới vào tour

```javascript
tour.addSteps([
  { element: '#new-element', content: 'Bước mới' }
]);
```

### `end()`
Kết thúc và dọn dẹp tour

```javascript
tour.end();
```

## 🌟 Best Practices

1. **Giữ nội dung ngắn gọn**: Mỗi bước nên chỉ giải thích một điều
2. **Sử dụng vị trí hợp lý**: Chọn position phù hợp để tooltip không bị che
3. **Không quá nhiều bước**: 5-7 bước là lý tưởng
4. **Test trên nhiều màn hình**: Đảm bảo tour hoạt động tốt trên mobile
5. **Cho phép bỏ qua**: Luôn có option để user bỏ qua tour

## 🐛 Xử lý lỗi

```javascript
const tour = new StepTour({
  steps: [
    { element: '#may-not-exist', content: 'Element có thể không tồn tại' }
  ]
});

// Library sẽ tự động log warning nếu element không tìm thấy
tour.start();
```

## 📱 Responsive Design

Library tự động:
- Điều chỉnh vị trí tooltip để không ra ngoài viewport
- Scroll element vào view
- Tính toán lại position khi window resize

## 🎯 Use Cases

- Onboarding người dùng mới
- Giới thiệu tính năng mới
- Hướng dẫn sử dụng form phức tạp
- Product tours
- Tutorial tương tác

## 📄 License

MIT License - Tự do sử dụng cho cả dự án cá nhân và thương mại

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📞 Liên hệ

- GitHub: [your-repo]
- Email: your-email@example.com

---

Made with ❤️ by [Your Name]
