// The page that docs/screenshots.mjs photographs for README.md. Every element with data-shot="<name>" becomes
// docs/images/<name>.png; the hash picks a whole-screen layout (#shell, #sheet) instead of the component cards.
import '../css/index.css';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AccountMenu, AddTile, Alert, AppShell, Avatar, Badge, Button, Card, ChipsInput, ChoiceChips, ColorPicker, Disclosure,
  Dropzone, EmptyState, Features, Field, Icon, IconButton, ImageInput, Input, KeyValue, LinkButton, PageTitle, Price,
  ProductCard, ProductGrid, SectionHeader, Segmented, Select, SelectableTile, Sheet, Skeleton, Slider, Spinner, Steps,
  Tabs, Textarea, ToastProvider, useToast, type IconName,
} from '../react/index';
import { ICONS } from '../icons.js';

const shirt = (bg: string, fg: string) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 40"><rect width="30" height="40" fill="${bg}"/><path d="M9 8l-5 3 2 5 3-1v15h12V15l3 1 2-5-5-3c-.5 1.7-2 3-4 3s-3.5-1.3-4-3z" fill="${fg}"/></svg>`,
);
const SAMPLES = [shirt('#e4e8fb', '#5c78f6'), shirt('#fde8e8', '#e25555'), shirt('#e3f6ec', '#2f9e6a'), shirt('#fff4dd', '#d79a1c')];
const NAV = [
  { href: '#/', label: 'Trang chủ', icon: 'home' as const, current: true },
  { href: '#/kho', label: 'Kho đồ', icon: 'hanger' as const },
  { href: '#/lich-su', label: 'Lịch sử', icon: 'clock' as const },
  { href: '#/cai-dat', label: 'Cài đặt', icon: 'settings' as const },
];
const noop = () => {};

function Components() {
  const [seg, setSeg] = useState('a');
  const [tab, setTab] = useState('all');
  const [size, setSize] = useState<string | null>('M');
  const [sizes, setSizes] = useState(['S', 'M', 'L']);
  const [slider, setSlider] = useState(0.6);
  const [color, setColor] = useState('#5c78f6');
  return (
    <div className="shots">
      <div data-shot="buttons">
        <Card title="Button, IconButton, LinkButton">
          <div className="td-row td-row--wrap">
            <Button variant="primary">Primary</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" icon="trash">Danger</Button>
            <Button variant="primary" loading>Loading</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="primary" size="sm">Small</Button>
            <IconButton icon="settings" label="Cài đặt" />
            <LinkButton icon="swap">Thay đổi</LinkButton>
          </div>
          <div style={{ marginTop: 12 }}><Button variant="primary" size="lg" pill block icon="wand" iconEnd="arrow">Nút chính (lg, pill, block)</Button></div>
        </Card>
      </div>

      <div data-shot="feedback">
        <Card title="Alert, Badge, Avatar, Spinner, Skeleton, Steps">
          <div className="td-stack td-stack--sm">
            <Alert kind="info">Thông tin: ảnh sẽ được xử lý trong khoảng 10 giây.</Alert>
            <Alert kind="success">Đã lưu thay đổi.</Alert>
            <Alert kind="warning">Bạn sắp hết lượt thử đồ.</Alert>
            <Alert kind="error">Không tải được ảnh, hãy thử lại.</Alert>
            <div className="td-row td-row--wrap">
              <Badge>Mặc định</Badge><Badge tone="success">Hoàn thành</Badge><Badge tone="danger">Thất bại</Badge><Badge tone="neutral">Trung tính</Badge>
              <Avatar name="Lan" size="sm" /><Avatar name="Minh" /><Avatar name="Tú" size="lg" /><Spinner />
            </div>
            <Skeleton style={{ height: 14, width: '60%' }} />
            <Steps steps={[{ label: 'Chọn ảnh', state: 'done' }, { label: 'Chọn đồ', state: 'current' }, { label: 'Kết quả', state: 'todo' }]} />
          </div>
        </Card>
      </div>

      <div data-shot="form">
        <Card title="Field, Input, Select, Textarea, Segmented, Slider, ColorPicker, Disclosure">
          <div className="td-stack">
            <Field label="Email" hint="Chúng tôi không chia sẻ email của bạn" htmlFor="g-email"><Input id="g-email" placeholder="ban@example.com" /></Field>
            <Field label="Có lỗi" error="Email không hợp lệ" htmlFor="g-err"><Input id="g-err" defaultValue="abc" /></Field>
            <div className="two">
              <Field label="Chọn" htmlFor="g-sel"><Select id="g-sel"><option>Một</option><option>Hai</option></Select></Field>
              <Field label="Ghi chú" htmlFor="g-note"><Textarea id="g-note" rows={1} defaultValue="Giao trước 17h" /></Field>
            </div>
            <Segmented label="Chất lượng" value={seg} onChange={setSeg} options={[{ value: 'a', label: 'Nhanh', note: '~8 giây' }, { value: 'b', label: 'Cao', note: '~20 giây' }]} />
            <Slider label="Độ ôm" value={slider} onChange={setSlider} ends={['Rộng', 'Ôm']} />
            <ColorPicker label="Màu chủ đạo" value={color} onChange={setColor} swatches={['#5c78f6', '#e25555', '#2f9e6a', '#d79a1c', '#1f2937']} />
            <Disclosure icon="palette" title="Mục mở rộng" note="(tùy chọn)" defaultOpen><p style={{ margin: 0 }}>Nội dung bên trong.</p></Disclosure>
          </div>
        </Card>
      </div>

      <div data-shot="layout">
        <Card title="PageTitle, SectionHeader, KeyValue, Features, tiles, Dropzone, EmptyState">
          <div className="td-stack">
            <PageTitle title="Tiêu đề trang" sub="Dòng mô tả ngắn dưới tiêu đề." action={<Button variant="soft" icon="plus">Thêm</Button>} />
            <SectionHeader icon="shirt" title="Tiêu đề mục" action={<LinkButton icon="arrow">Xem tất cả</LinkButton>} />
            <div>
              <KeyValue label="Gói">Store Pro</KeyValue>
              <KeyValue label="Hết hạn">31/12/2026</KeyValue>
            </div>
            <Features items={[{ icon: 'zap', title: 'Nhanh', note: 'Kết quả trong vài giây' }, { icon: 'shield', title: 'Riêng tư', note: 'Ảnh chỉ bạn xem' }, { icon: 'gem', title: 'Đa dạng', note: 'Hàng nghìn mẫu' }]} />
            <div className="tiles">
              <AddTile label="Thêm" onClick={noop} />
              <SelectableTile src={SAMPLES[0]} alt="Mẫu 1" selected onToggle={noop} />
              <SelectableTile src={SAMPLES[1]} alt="Mẫu 2" selected={false} onToggle={noop} />
              <Skeleton style={{ aspectRatio: '3 / 4' }} />
            </div>
            <Dropzone title="Kéo thả hoặc bấm để tải ảnh" hint="JPG, PNG, WEBP" onClick={noop} onFiles={noop} />
            <EmptyState icon="image" title="Chưa có ảnh nào" action={<Button variant="soft">Tải ảnh lên</Button>}>Ảnh bạn tải lên sẽ hiện ở đây.</EmptyState>
          </div>
        </Card>
      </div>

      <div data-shot="commerce">
        <Card title="Tabs, ProductCard, ProductGrid, ChoiceChips, ChipsInput, Price, ImageInput">
          <div className="td-stack">
            <Tabs label="Nhóm" value={tab} onChange={setTab} items={[{ value: 'all', label: 'Tất cả', count: 12 }, { value: 'tops', label: 'Áo' }, { value: 'bottoms', label: 'Quần / Váy' }]} />
            <ProductGrid>
              <ProductCard image={SAMPLES[0]} name="Áo sơ mi trắng cổ đức" price={350000} meta="Mai Shop" onClick={noop} />
              <ProductCard image={SAMPLES[1]} name="Áo thun đỏ" price={490000} meta="Mai Shop" selected onClick={noop} corner={<Badge>Đang mặc</Badge>} />
              <ProductCard image={SAMPLES[2]} name="Áo polo xanh" price={199000} badge={<Badge tone="success">Đang bán</Badge>} />
            </ProductGrid>
            <Field label="Chọn size"><ChoiceChips label="Size" options={['S', 'M', 'L', 'XL']} value={size} onChange={setSize} /></Field>
            <Field label="Nhập size" htmlFor="g-sizes"><ChipsInput id="g-sizes" value={sizes} onChange={setSizes} placeholder="Gõ rồi Enter" /></Field>
            <div className="td-row"><Price value={1290000} /></div>
            <div className="two">
              <div style={{ maxWidth: 200 }}><ImageInput src={SAMPLES[3]} title="Ảnh sản phẩm" hint="Bấm hoặc kéo thả" onFile={noop} /></div>
              <div style={{ maxWidth: 200 }}><ImageInput src={null} title="Ảnh sản phẩm" hint="Bấm hoặc kéo thả" onFile={noop} /></div>
            </div>
          </div>
        </Card>
      </div>

      <div data-shot="icons">
        <Card title={`Icon (${Object.keys(ICONS).length})`}>
          <div className="icons">
            {(Object.keys(ICONS) as IconName[]).map((n) => <span key={n}><Icon name={n} />{n}</span>)}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Shell() {
  const toast = useToast();
  useEffect(() => { toast('Đã thêm vào kho đồ'); }, [toast]);
  return (
    <AppShell
      product="Thử đồ AI"
      nav={NAV}
      end={<AccountMenu name="Lan Nguyễn" email="lan@example.com" items={[{ label: 'Tài khoản', icon: 'user', href: '#' }, { label: 'Đăng xuất', icon: 'logout', href: '#', danger: true }]} />}
    >
      <div className="td-stack td-stack--lg">
        <PageTitle title="Kho đồ" sub="Các món bạn đã lưu từ cửa hàng." action={<Button variant="primary" icon="plus">Thêm đồ</Button>} />
        <ProductGrid>
          {SAMPLES.map((s, i) => <ProductCard key={s} image={s} name={['Áo sơ mi trắng', 'Áo thun đỏ', 'Áo polo xanh', 'Áo khoác vàng'][i]} price={[350000, 290000, 199000, 650000][i]} meta="Mai Shop" onClick={noop} />)}
        </ProductGrid>
      </div>
    </AppShell>
  );
}

function SheetDemo() {
  return (
    <div style={{ padding: 24 }}>
      <Sheet open onClose={noop} title="Chia sẻ workspace" footer={<><Button variant="ghost">Huỷ</Button><Button variant="primary">Lưu</Button></>}>
        <div className="td-stack">
          <Field label="Email người nhận" htmlFor="s-mail"><Input id="s-mail" defaultValue="minh@example.com" /></Field>
          <Segmented label="Quyền" value="edit" onChange={noop} options={[{ value: 'edit', label: 'Được sửa' }, { value: 'view', label: 'Chỉ xem' }]} />
        </div>
      </Sheet>
    </div>
  );
}

const mode = location.hash.slice(1);
createRoot(document.getElementById('root')!).render(
  <ToastProvider>{mode === 'shell' ? <Shell /> : mode === 'sheet' ? <SheetDemo /> : <Components />}</ToastProvider>,
);
