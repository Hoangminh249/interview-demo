# Evidence Register - Interview Demo Sandbox

> Pham vi: bang chung nay chi tham chieu den repository `interview-demo` duoc tao tai may. Khong duoc dien giai thanh bang chung cua Maximum/CRM/MTC Group.

| Evidence ID | Noi dung co the doi chieu | Vi tri / lenh |
|---|---|---|
| E-01 | Cau truc repository va pham vi demo | `README.md` |
| E-02 | Logic rut tien, OTP/cooldown, state machine hoa hong, tam giu/thu hoi | `src/domain.js` |
| E-03 | Test boundary, duplicate request, cooldown, so du, transition | `test/domain.test.js` |
| E-04 | Ket qua test local | Chay `node --check src/domain.js; node --test` |
| E-05 | Ket qua scenario end-to-end trong bo nho | Chay `node src/app.js` |
| E-06 | Review doc lap va cac finding con mo | `docs/REVIEW.md` |
| E-07 | CI configuration | `.github/workflows/ci.yml` |
| E-08 | Commit local | Chay `git log -1 --oneline` |
| E-09 | Deploy | `DEPLOYMENT.md` - **NOT RUN**, khong co UAT/production |

## Caption goi y khi chup man hinh

- `E-02 - Interview Demo Sandbox: logic xu ly nghiep vu, src/domain.js.`
- `E-04 - Interview Demo Sandbox: node --test, ket qua local.`
- `E-06 - Interview Demo Sandbox: review findings va khuyen nghi.`
- `E-09 - Interview Demo Sandbox: deploy chua chay, khong co moi truong/uy quyen.`

Khong dung caption co cum tu "Maximum da trien khai", "MTC source" hoac "production".
