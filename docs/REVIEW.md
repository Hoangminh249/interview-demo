# AI Review va Human Review Checklist (Sandbox)

| Finding | Severity | File/line | Impact | Recommendation | Status |
|---|---|---|---|---|---|
| Du lieu luu trong bo nho | High | `src/domain.js` | Mat du lieu khi restart; khong an toan khi nhieu instance | Dung PostgreSQL + transaction/row lock + unique idempotency key | Open |
| OTP chi la boolean | High | `src/domain.js` | Khong co TTL, rate limit, xac minh provider | Tich hop OTP service, hash/challenge, audit log | Open |
| 5 ngay lam viec chua co calendar | Medium | `src/domain.js` | Sai deadline ngay le/cuoi tuan | Dung business calendar duoc PO phe duyet | Open |
| Thue dung `Math.round` | Medium | `src/domain.js` | Co the sai quy tac lam tron ke toan | Xac nhan rounding policy, luu don vi nho nhat | Open |
| Khong co deploy | Info | `.github/workflows/ci.yml` | CI chi verify code, khong cap nhat moi truong | Them UAT gate, migration review, smoke test va rollback runbook | Open |

## Ket luan review

Code sandbox dap ung cac acceptance criteria da liet ke trong `IMPLEMENTATION_PLAN.md`; khong duoc suy ra rang no dap ung nghiep vu hay bao mat cua he thong MTC that.
