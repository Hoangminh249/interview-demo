# Ke hoach va Acceptance Criteria (Sandbox)

## Thu tu thuc hien

1. Rut tien: uu tien do la luong co tac dong tai chinh.
2. Vong doi hoa hong: tao state machine de ngan chuyen trang thai sai.
3. Tam giu, thu hoi va vi pham: rang buoc gioi han va audit toi thieu.

## Acceptance Criteria co the kiem tra

- Rut < 100.000d bi tu choi; rut dung 100.000d duoc xep hang neu du so du.
- Cung `idempotencyKey` tra lai cung ket qua, khong tru tien lan hai.
- Doi tai khoan can OTP; trong 24 gio sau doi, yeu cau rut bi tu choi.
- Hoa hong chi di qua `PENDING -> REVIEWING -> APPROVED -> PAID`; khi PAID, thue = 10% lam tron.
- Tam giu lan dau <= 30 ngay; khi da gia han, gioi han trong demo la <= 60 ngay. Giai trinh co han 5 ngay lam viec (chua co calendar thuc te).
- Muc vi pham nam trong [1,4]; mot ho so chi khieu nai mot lan.

## Gia dinh va cau hoi cho PO

- Demo chua ket noi database, queue, OTP provider, RBAC thong nhat hay accounting ledger.
- `60 ngay` la gia dinh cho tong thoi gian sau mot lan gia han; can PO xac nhan gia han them bao nhieu ngay.
- 10% TNCN duoc ap tai `PAID` trong demo; can business xac nhan co nguong thue/ngoai le.
- "5 ngay lam viec" chua loai tru thu bay, chu nhat va ngay le.
