# Interview Demo - MTC technical workflow

> **Minh bach:** Day la sandbox tu tao de dien tap quy trinh ky thuat. Day **khong phai** source code, ticket, test result hay ban trien khai cua Maximum/CRM/MTC Group.

## Pham vi pilot

| Nhom issue | Minh hoa co the chay | Chua duoc khang dinh |
|---|---|---|
| Rut tien | Muc toi thieu 100.000d, OTP doi tai khoan, cooldown 24 gio, idempotency, so du | Ky rut tien va quy tac doi tac |
| Hoa hong | 5 trang thai, transition hop le, khau tru 10% khi PAID | Cong thuc thuc te va thoi diem doi soat |
| Tam giu/thu hoi | 30 ngay, 1 lan gia han (60 ngay), giai trinh 5 ngay, thu hoi | Ngay lam viec, so du am va quy trinh phe duyet |
| Vi pham | Muc 1-4 va khieu nai mot lan | Noi dung bien ban/can cu phap ly |

## Chay tai may

Yeu cau: Node.js 22+.

```powershell
cd interview-demo
node --check src/domain.js
node --test
node src/app.js
```

Khong co dependency ben thu ba; do do khong can `npm install`.

## Workflow thuc hien

```text
Issue -> Acceptance criteria -> Code nho, co review -> Test boundary/authorization
      -> CI (check + test) -> UAT/staging (chua thuc hien) -> Production (khong duoc phep)
```

## Trang thai phase

| Phase | Trang thai | Bang chung |
|---|---|---|
| Discovery | COMPLETED (sandbox) | Cau truc va pham vi tai README nay |
| Plan | COMPLETED (sandbox) | `docs/IMPLEMENTATION_PLAN.md` |
| Build | COMPLETED (sandbox) | `src/domain.js` |
| Test | COMPLETED local | `test/domain.test.js`; chay `node --test` |
| Review | COMPLETED | `docs/REVIEW.md` |
| Deploy | NOT RUN | Khong co UAT/production hay quyen deploy |

## Bang chung de chup man hinh trung thuc

Chup terminal sau khi tu chay cac lenh tren, sau do chup `src/domain.js`, `test/domain.test.js`, `docs/REVIEW.md`, va file workflow CI. Caption nen ghi ro: **Interview demo - sandbox, khong phai source MTC**.
