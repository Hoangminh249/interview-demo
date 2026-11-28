# Runbook chup evidence that

Mo PowerShell tai thu muc `interview-demo`, sau do chay tung lenh sau va chup dung ket qua hien thi:

```powershell
Get-ChildItem -Recurse -File | Select-Object FullName
node --check src/domain.js
node --test
node src/app.js
git status --short
git log -1 --oneline
```

Sau do mo bang editor va chup cac file: `src/domain.js`, `test/domain.test.js`, `docs/REVIEW.md`, `.github/workflows/ci.yml`.

Checklist truoc khi gui:

- Nhan "Interview Demo Sandbox" hien trong anh/caption.
- Khong co token, tai khoan, ho ten khach hang hay du lieu that.
- Deploy ghi dung `NOT RUN`.
- Khong crop de che loi hay sua ket qua terminal.
