# 引き継ぎメモ：GitHub Pages 公開方式の整理（2026-12-08）

## 概要

2026年12月8日、運営メールで **「Deploy GitHub Pages」ワークフロー失敗** が複数回届いた。  
本番サイトは **午前時点ですでに12月更新（203日分など）が表示されていた** が正しく、失敗は **Actions デプロイ経路だけ** の問題だった。  
同日午後に **公開方式を GitHub Actions に統一**し、**リポジトリ内の開発用ファイルが URL で見えていた問題** も解消した。

`docs/` 配下は **GitHub Pages には載せない**（`.github/workflows/pages.yml` の rsync 除外）。

---

## タイムライン（2026-12-08 JST 目安）

| 時刻帯 | 出来事 |
|--------|--------|
| 早朝 | `b1fb1c6` … 12月公表（備蓄203日分等）を反映して push |
| 早朝 | `3c68c3c` … AI向け `llms.txt`・構造化データ・ガイド同期を push |
| 早朝 | 上記2回の **Deploy GitHub Pages は失敗**（失敗メール） |
| 早朝 | ユーザー確認：**本番は12月表示になっていた**（push 後） |
| 午前 | `d5d9a27` … ワークフローに `permissions: actions: read`、`_pages` ステージング（`.cursor` 等除外） |
| 午後 | GitHub 設定で Pages の `build_type` を **legacy → workflow** に変更 |
| 午後 | `05eae34` … ワークフローコメント更新・再デプロイ成功 |
| 午後 | 本ファイル作成と `docs/` の Pages 配信除外 |
| 午後 | `https://gontarobee.github.io/oil/.cursor/...` が **404** になることを確認 |

---

## 原因の整理

### 1. 二重の公開経路があった

- **GitHub API 上の設定（当時）**: `build_type: legacy` … **`main` ブランチ直下をそのまま公開**
- **リポジトリ内**: `.github/workflows/pages.yml` … **GitHub Actions 経由でも公開しようとする**

`main` に push するたび **legacy が本番を更新**するため、12月の内容は **Actions が失敗しても本番は新しくなっていた**。

### 2. Actions だけ失敗していた理由

ログ（例: run `47908835583`）:

- `upload-pages-artifact` は **成功**（`github-pages` artifact 作成）
- `deploy-pages` が **失敗**: `No artifacts named "github-pages" were found`

`deploy-pages` が同一 workflow run の artifact を API で参照するには、ワークフローに **`permissions: actions: read`** が必要だった（当時は未設定）。

### 3. legacy 継続時のリスク

`.nojekyll` により Jekyll 無効の静的配信のため、**`main` にあるファイルは原則すべて URL で配信され得る**。  
実際に次が **HTTP 200** で閲覧可能だった（修正前）:

- `https://gontarobee.github.io/oil/.cursor/rules/site-maintenance-push.mdc`

---

## 採用した方針（今後の標準）

**GitHub Actions 一本化（README の手順どおり）**

| 項目 | 内容 |
|------|------|
| Pages 設定 | **Build and deployment → GitHub Actions**（`build_type: workflow`） |
| ワークフロー | `.github/workflows/pages.yml` |
| 公開物 | CI 上で `_pages` に rsync。**除外**: `.git/`, `.github/`, `.cursor/`, `docs/` |
| 本番反映 | `main` push 後、**Actions が成功した内容のみ**が本番（失敗時は前回成功分のまま） |

---

## 関連コミット

- `d5d9a27` … `actions: read`、`_pages` ステージング
- `05eae34` … 運用コメント
- （本コミット）… `docs/引き継ぎ_2026-12-08_GitHub-Pages公開.md`、rsync で `docs/` 除外

（12月データ本体: `b1fb1c6`、AI向け: `3c68c3c`）

---

## 運用チェックリスト（次回困ったとき）

1. **本番が古い**  
   - [Actions](https://github.com/gontarobee/oil/actions) で **Deploy GitHub Pages** が緑か  
   - Settings → Pages で Source が **GitHub Actions** か  

2. **失敗メールが来た**  
   - ログの最終ステップ（`deploy-pages` / artifact 名 `github-pages`）  
   - `permissions` に `actions: read` があるか（`pages.yml`）  

3. **意図しないファイルが公開されていないか**  
   - 例: `/.cursor/`, `/docs/` → **404** であること  
   - 新しい除外が必要なら `Stage static files` の rsync `--exclude` に追加  

4. **日次の備蓄更新**  
   - 従来どおり `.cursor/rules/site-maintenance-push.mdc` に従う（push 後は Actions 成功を確認）

---

## 参照

- 公開 URL: https://gontarobee.github.io/oil/
- ワークフロー: `.github/workflows/pages.yml`
- README: 「GitHub Pages で公開する手順」