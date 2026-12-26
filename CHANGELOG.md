## v0.48.0 — 2026-12-26

- Rebuilt the workspace navigation, dashboard hierarchy, action placement and responsive layout as a new experience layer.
- Introduced a desktop-first dashboard with clearer task, library, schedule and notice entry points.
- Reworked mobile navigation and compact layouts while retaining existing module hooks and browser-local storage keys.
- Added `assets/experience.css`; the previous stylesheet remains as a compatibility layer for existing modules.
- Source-level implementation only; visual and interaction verification on physical devices remains pending.

## [v0.47.0] — 2026-12-26

### NOA visual redesign
- PCをメイン利用環境として、サイドバー・トップバー・ホーム・各ワークスペースの視覚設計を再構成。
- 明るいパステルカラー、やわらかなグラデーション、丸みのあるカード、統一アイコンで全体のデザインを統一。
- タブレット・スマートフォン向けにナビゲーション、カード、フォーム、余白を再配置。
- 小学校・中学校・高校・共通の学校段階プロフィールを追加。
- 担当・役割、主な教科・担当領域を設定可能にし、ホームの案内とクイックアクセス順を最適化。
- 既存の機能ID、データ保存キー、データ形式は維持。

### Compatibility
- 既存データは従来どおり同じブラウザ内に保存。
- 学校段階プロフィールは既存の設定保存領域へ追加。既存設定は保持。
- リポジトリ名・公開URLは変更していません。

## [v0.45.0] — 2026-12-26

### NOA Staff Desk — teacher-first workflow
- 仕事の登録項目に優先度、状態、次の行動、依頼元・関連先を追加。
- 未対応 / 予定に入れた / 対応中 / 返答待ち / 完了の状態を管理。
- 期限超過、優先度、固定状態を一覧に反映。
- 検索・状態フィルター・編集・固定・アーカイブ・復元・完全削除に対応。
- 旧形式のローカル保存データをそのまま読み込み、既存レコードに新項目を補完する後方互換を維持。
- NOA形式のStaff Desk JSON書き出しを追加。

### Compatibility
- リポジトリ名・公開URL・既存localStorageキーは変更していません。
- このリリースは引き続きブラウザ内のローカル試作です。学校全体の共有・同期機能ではありません。

## [v0.44.0] — 2026-12-26

### Brand rename: NOA
- アプリの表示名・ロゴ表記・ブラウザタイトルを「NOA」に統一。
- ホーム画面への追加時のアプリ名（Web App Manifest）をNOAへ変更。
- DIGITAL BOARD、BOARD STUDIO、自動チャイム画面のブランド表記を更新。
- NOA（旧名称：forio.teacher）としてバックアップの案内文を更新。既存の保存キー・バックアップ識別子は維持し、過去データとの互換性を保持。
- Service Workerのキャッシュ名とアセット参照を更新し、旧キャッシュから新しいNOA画面へ移行。

### Compatibility
- 公開URLと既存のブラウザ内データ保存領域は変更していません。
- 旧名称で作成したバックアップJSONも引き続き読み込めます。

## [v0.43.0] — 2026-12-23

### 共通デザインシステムの統一
- サイドバー、ナビゲーション、ヘッダー、本文、見出し、カード、フォームの共通トークンを追加。
- 色、境界線、角丸、影、フォーカス表示、余白の基準を整理。
- 展開・折りたたみ・タブレット・モバイルのサイドバー幅を同一の変数で管理。
- ホームと各機能ページのコンテンツ最大幅を統一し、広い画面での間延びを抑制。
- 検索欄、操作ボタン、入力欄、カードの境界・高さ・フォーカス状態を調整。
- モーション軽減設定に対応。
- HTML、アプリ、専用画面、Service Worker、Manifestのキャッシュ参照をv0.43.0へ更新。

### Verification
- JavaScript構文、CSS括弧整合性、HTMLアセット参照、Service Workerのバージョンをソース上で確認。
- 実ブラウザ・実機の視覚確認は未実施。画面幅別の表示確認は継続。

## [v0.42.0] — 2026-12-23

### Sidebar spacing & alignment
- サイドバーの実幅とメイン領域の左オフセットを同じCSS変数で管理するよう統一。
- 展開時・折りたたみ時・タブレット・スマートフォンで、メイン領域の幅計算と余白を一致。
- ホーム、全機能ページ、作業パネル、職員室デスク、フッターの左右基準線を統一。
- ヘッダーと本文の左右余白を画面幅に応じて連動。
- スマートフォンではサイドバーをオーバーレイ表示とし、本文に不要な左余白を残さない。
- CSS・HTML・Service Worker・Manifestのキャッシュバージョンを更新。

### Verification
- CSSの括弧整合性、HTML / JS参照バージョン、レスポンシブ指定をソース上で確認。
- 公開ページの実ブラウザ表示は取得環境の制約により未確認。実機での最終確認は継続。

## v0.42.0 — 2026-12-23

### 画面全体の再構築・表示調整
- ホーム、ワークスペース設定、機能ページ、共通ナビゲーションの余白・文字サイズ・行間・カード境界を統一。
- PC・iPad・スマートフォンでの表示幅に応じて、サイドバー、検索、カード、設定項目のレイアウトを調整。
- 設定画面の概要カード、表示設定、自動チャイム設定を読みやすいまとまりに再配置。
- フォーカス表示、タップ領域、入力欄の最小高さを調整。

### 検証
- JavaScript構文、CSSの括弧整合性、更新対象ファイルの参照をソース上で確認。
- 公開ページへの接続と実ブラウザのスクリーンショット取得は実行環境から利用できず、実機の最終表示確認は未完了。

## v0.40.0 — 2026-12-23

### ワークスペース設定の統合
- 自動チャイムの時刻・曜日・有効状態・音量を「設定・アカウント」内で管理できるよう変更。
- チャイム設定を独立ページからワークスペース中心の操作へ統合し、同じ端末内の既存設定キーを引き継ぎ。
- ワークスペースを開いている間、設定した時刻にブラウザ音声を再生するスケジューラーを追加。
- 表示設定・バックアップ・端末保存の案内と同じ設定画面にまとめ、スマートフォンでも操作しやすい配置に調整。

### 制約・検証
- 音声はユーザー操作による有効化が必要。ページを閉じた場合、画面ロックやバックグラウンド制限時の再生は保証されない。
- 設定は端末内保存。別端末との自動同期・学校放送設備との連携は未実装。
- JavaScript構文と変更箇所の参照整合性をソース上で確認。実機音声・iPad表示の確認は別途必要。

## v0.39.0 — 2026-12-23

### 自動チャイム設定（初期実装）
- 独立した自動チャイム設定ページを追加し、ワークスペースのナビゲーションからアクセス可能に。
- 時刻・チャイム名・曜日・有効／無効を自由に登録し、端末内へ自動保存。
- 自動再生のON/OFF、音量調整、音声有効化、試聴を実装。
- Web Audio APIによるオリジナルの電子チャイム音を生成。
- ブラウザの自動再生制限、バックグラウンド・画面ロック時の制約、端末ごとのローカル保存を画面に明記。
- 放送設備との連携や端末をまたぐ設定同期は未実装。実運用前に対象端末での継続再生テストが必要。

### Verification scope
- 既存のホーム画面・ナビゲーションを維持したまま、独立ページとして追加。
- 実機での音声出力、長時間動作、画面ロック中の再生は未検証。

## v0.38.0 — 2026-12-22
- iPadでの機能ページ上部の余白とワークスペース間隔を再調整。
- 作成・保存一覧を画面上部から連続して表示するレイアウトへ整理。
- タブの左揃え、入力欄の幅、保存一覧の配置を統一。
- モジュール描画エラー時に空白画面ではなく再読み込み案内を表示。
- 実際の表示・操作確認は別途必要。

## [v0.37.0] — 2026-12-22

### Layout and usability refinement
- Rebuild the VERSION HISTORY rows as a compact two-column list with consistent line-height, padding, separators, and wrapping on iPad and mobile.
- Reduce excess footer and page-bottom spacing without forcing content to stretch vertically.
- Align workbench intro, tabs, compose/list panels, saved-item headings, and related links to their content height.
- Improve long titles, notes, and timestamps wrapping so they do not create overflow or oversized rows.
- Align all app asset references and Service Worker cache to v0.37.0.

### Verification scope
- Source-level JavaScript and Service Worker syntax, CSS brace balance, duplicate IDs, and version references checked.
- Real iPad/Safari visual checks and complete per-feature interaction tests remain to be performed.

## [v0.36.0] — 2026-12-22

### Workspace structure
- Reorganized the navigation around the planned six work areas.
- Moved My Library and Network Sharing into a dedicated Common Workspace group.
- Added Staffroom Desk, My Library, and Network Sharing as a separate common-workspace section on the home catalog.
- Added Settings and Help to the home catalog so every navigation destination is discoverable.
- Corrected the collaboration group count and aligned module breadcrumbs with the new information architecture.
- Kept classroom display and teacher controls separated; no unsupported Wi-Fi live-sync claims were added.

## [v0.35.0] — 2026-12-22

### iPad layout and network handoff
- Remove the literal escaped newline between Home and Staffroom Desk navigation items.
- Replace conflicting inherited page layout rules: module pages no longer reserve a large flex/min-height area, and the eyebrow label no longer stretches into a full-width colored band.
- Normalize the back action, eyebrow, title, description and work area spacing at the top of every module.
- Rebuild Network Sharing as a clear send / receive / restore workflow with device share-sheet support, file download, file picker and drag-and-drop import.
- Explain the same-Wi-Fi shared-folder handoff accurately; do not imply Wi-Fi discovery, pairing or real-time sync is implemented.
- Validate product/schema/known storage keys during restore and clear known app keys before applying a full backup.
- Align application assets, manifest, Service Worker cache and release notes to v0.35.0.

### Verification scope
- JavaScript and Service Worker syntax, CSS brace balance, navigation markup, IDs and version references checked from source.
- Physical iPad/Safari visual and touch testing, plus real Wi-Fi transfer between separate devices, remain unverified.

## [v0.34.0] — 2026-12-22

### Layout integrity and product audit
- Remove the literal escaped newline rendered between Home and Staffroom Desk navigation items.
- Normalize the vertical start position of Home and module pages; remove inherited minimum-height behavior that could leave large empty areas on short pages.
- Tighten the back link, eyebrow, title, lead and panel vertical rhythm with explicit margins.
- Align all page asset references and Service Worker cache version to v0.34.0.
- Add a product capability map and phased development plan in docs/PRODUCT-PLAN.md; distinguish implemented local functions from draft-only and planned functions.

### Verification scope
- Source-level syntax, version references, and navigation markup checked after changes.
- Actual iPad/Safari rendering and tap-through remain unverified.

## [v0.33.0] — 2026-12-22

### iPad・表示崩れの修正
- サイドバーのホーム項目直後に混入していた文字列「\\n」を除去。
- ホーム・機能ページの幅を再定義し、iPadでの横方向のはみ出しを抑制。
- 機能ページの見出し・説明・作業エリアの上部余白を整理。
- ページ内タブ、作成フォーム、保存一覧の幅を親領域内に制限。
- ホームの更新情報をv0.33.0に統一。

### キャッシュ・読み込み改善
- Service Workerの登録URLにバージョンを付け、更新確認を明示。
- 更新時のナビゲーション・アセット取得で古いキャッシュを優先しないよう変更。
- 旧キャッシュの削除と新バージョンへの切替を維持。

### 検証範囲
- HTML内の不要な文字列、JS構文、CSS括弧整合性、各ページの参照バージョンを確認。
- 実機Safariでの表示・タップ確認は未実施。

## [v0.32.0] — 2026-12-22

### Tablet display and workbench corrections
- iPadで確認された機能ページ上部の過剰な余白を縮小し、戻る・見出し・説明・ワークスペースの間隔を再調整。
- ページ内タブの横並び配置を左揃えに固定し、中央に散らばる配置を修正。
- 教材・プリント等の作成フォームと保存一覧を、iPad横向きでも2カラムで見渡せる密度に調整。狭い画面では1カラムへ切り替え。
- 職員室デスクのナビゲーションに混入していた文字列を修正。
- HTMLから参照するCSS・JavaScriptのバージョンをv0.32.0へ統一。

### Nearby device handoff
- ネットワーク共有にOS標準のファイル共有シートを使う「近くの端末へ共有」を追加。対応端末ではAirDrop等の共有先を選択可能。
- 従来のJSONダウンロード／復元も維持。
- ネットワーク共有画面にオンライン・オフライン表示を追加。ただしWi-Fi接続そのものを検出した表示ではないことを明記。
- リアルタイム同期、端末ペアリング、クラウド共有は未実装のまま明確化。

### Verification
- JavaScript構文、CSS括弧整合性、HTML参照バージョン、Service Workerキャッシュ参照を確認。
- 実ブラウザ・iPad実機の再確認は未実施。

## [v0.31.0] — 2026-12-22

### Staffroom Desk
- 「職員室デスク」を独立したワークスペースとして追加。ホームのクイックアクセスとサイドバーから開けるように変更。
- 口頭依頼・回覧・確認事項・授業準備を一か所に記録する受け取りフォームを追加。
- 期限、種類、メモ、未対応／対応中／完了の状態、優先ピン留めを管理。
- 未対応・対応中・完了・期限超過の件数を一覧表示し、検索・状態絞り込み・JSON書き出しに対応。
- 端末内ローカル保存であること、実在する個人情報や機密情報を入力しない注意を明示。
- 新しいデスク画面を既存のトップ画面の余白・カード・文字階層に合わせてレスポンシブ化。

### Existing workspace
- 既存の教材制作・授業計画・ライブラリ・スケジュール・お知らせ・BOARD STUDIOの導線と機能は維持。
- 全ページのキャッシュ参照をv0.31.0へ更新。

### Verification
- JavaScript構文、CSS括弧整合性、HTML重複ID、ナビゲーションと画面定義の対応をソース上で確認。
- 実ブラウザ・実機での視覚確認と全操作試験は未実施。

## [v0.30.0] — 2026-12-22

### Homepage-led responsive layout
- トップ画面の余白・文字階層・カードのまとまりを各機能ページへ展開。
- サイドバー幅に連動する本文幅と、画面幅に応じた作成／一覧レイアウトを再調整。
- 機能ページの見出し・タブ・入力欄・カードの寸法と余白を統一。
- BOARD STUDIOをビューポート基準の作業領域へ再構成し、ツールバー・キャンバス・ページバーの高さとスクロール領域を整理。
- DIGITAL BOARD操作画面を同じ余白・文字階層に揃え、狭い画面では縦一列へ切り替え。
- スマートフォンでの横はみ出しを抑制し、操作要素の折り返しとタッチ領域を改善。
- 動きを抑えるOS設定（prefers-reduced-motion）を尊重。

### Verification
- JavaScript構文、CSS括弧整合性、HTML／Service Workerのバージョン参照をソース上で確認。
- 実ブラウザの視覚確認、iPhone／iPad／PC実機確認は未実施。

## [v0.29.0] — 2026-12-22

### Workspace, BOARD STUDIO & device handoff
- Sidebar and content width use explicit expanded/collapsed geometry with synchronized transitions.
- Sidebar toggle remains visible with accessible state and mobile overlay behavior.
- Home dashboard spacing, typography hierarchy and responsive card gutters refined.
- BOARD STUDIO toolbar, drawing rail, canvas and inspector transitions refined.
- DIGITAL BOARD control surfaces receive responsive spacing and interaction feedback improvements.
- Network sharing page now exposes JSON backup/restore as a practical cross-device handoff path.
- Clarifies that Wi-Fi direct pairing and live cross-device sync require an authenticated signaling/sync service and are not implemented in this static preview.
- All core HTML, CSS, JavaScript and Service Worker cache references updated to v0.29.0.

### Verification
- Source syntax and version references checked after updates.
- GitHub Pages live rendering and physical-device testing remain unverified.

## v0.28.0 — 2026-12-22

### Adaptive layout & settings
- 画面幅からスマートフォン・タブレット・デスクトップを自動判定し、表示スケールを切り替えるプロファイルを追加。
- 設定画面に自動最適化／手動調整、表示比率90〜110%、コンテンツ幅の選択を追加。
- 設定変更は端末内設定データへ保存し、画面サイズ変更時に自動プロファイルを再適用。
- 設定画面からバックアップ書き出し・復元を直接実行できるよう改善。
- 作業ページの作成欄・保存一覧の比率、カード内余白、狭幅での折り返しを再調整。

### Verification
- JavaScript構文・CSS整合性・設定項目とイベント接続を検査。
- 実機ブラウザ・GitHub Pagesの視覚的な配信確認は別途必要。

## [v0.27.0] — 2026-12-22

### Layout & usability
- 全機能ページ共通の本文幅、上端、見出し、戻る操作、本文余白を再調整。
- サイドバー開閉ボタンをヘッダー左端に統一し、展開時は折りたたみ、折りたたみ時は展開の矢印表示へ変更。
- サイドバーを閉じた際のアイコンレール幅と本文幅の計算を統一。ツールチップで機能名を確認可能。
- 各機能ページの作成フォーム・保存一覧・ガイド・関連機能の余白、文字サイズ、太字階層、入力欄の高さを整理。
- 狭い画面では作成・保存一覧を縦並びにし、検索欄・操作ボタンの押しやすさを改善。
- 機能ページ以外の設定・ヘルプ・専用ツールにも共通の見出し・カード・本文幅を適用。
- アプリ・スタイル・Service Workerのバージョン参照を更新。

### Verification
- JavaScript / Service Worker構文、CSS括弧整合性、HTML ID重複、ナビゲーションと画面定義の対応を検査。
- GitHub Pagesの実機ブラウザ表示、iPhone/iPadでの目視確認は未実施。

## v0.26.0 — 2026-12-22

### Page interiors & responsive layout
- 設定ページに端末内データの件数サマリーを追加し、保存先・同期状況・プレビュー上の注意を明確化。
- 本文パネルと各ページコンテナの上端配置を明示し、余分な縦方向の空白や中央寄せの影響を抑制。
- デスクトップの折りたたみサイドバーにアイコンツールチップを追加。
- 760px以下ではサイドバーをオーバーレイ式に統一し、開閉と本文幅の競合を修正。
- 見出し・説明文・カード内テキストの文字サイズ、太さ、行間を調整。

### Verification
- JavaScript構文、CSS括弧整合性、HTML重複ID、ナビゲーションと各ページ定義をソース上で検査。
- 公開ページの実機表示・操作確認は別途必要。

## v0.26.0 — 2026-12-22

### Navigation & page layout
- デスクトップのサイドバーを折りたたみ可能にし、閉じた状態ではアイコンのみを表示。
- モバイルではオーバーレイ式の開閉を維持し、画面幅に応じた状態切替を追加。
- 全機能ページの本文領域を上端基準のブロック配置に統一し、見出し・説明・本文の余白を整理。
- 設定・アカウントとヘルプを専用ページ構成に再設計。項目の階層、太字、関連ページへの導線を改善。
- サイドバーの各機能アイコンにツールチップとアクセシブルなラベルを追加。
- キャッシュバスターとService Workerのバージョンを更新。

### Verification
- JavaScript / Service Worker構文、CSS括弧整合性、HTML重複ID、全26ナビゲーションキーとの対応をソース上で確認。
- 公開ページのライブ取得と実機ブラウザでの目視・操作確認は未実施。

## v0.26.0 — 2026-12-22
- サイドバーをデスクトップで折りたたみ可能にし、閉じた状態ではアイコンのみを表示。
- モバイルでは従来どおりオーバーレイ式の開閉を維持し、画面幅変更時の状態を整理。
- 全機能ページの本文領域をブロック配置に固定し、タイトル・説明・本文の上端基準と余白を統一。
- 設定・アカウントとヘルプを専用ページレイアウトに再構成し、項目の階層・太字・関連リンクを整理。
- サイドバーの各アイコンにツールチップとアクセシブルなラベルを追加。
- キャッシュバスターとService Workerのバージョンを更新。

### Verification
- JavaScript構文、CSS括弧整合性、HTML重複ID、ナビゲーション定義との整合性を確認予定。
- 実機ブラウザでの表示・操作確認は未実施。

# Changelog

## [v0.24.1] — 2026-12-22

### Page interiors & readability
- 16のワークベンチにページ別の作業手順を設定。
- 各ワークベンチに関連機能へのショートカットを追加し、作業の流れを接続。
- 見出し・ラベル・保存一覧の文字の太さと階層を調整。
- 入力欄、ボタン、カード、注意書きの見た目とフォーカス表示を統一。
- 小さい画面ではカードと関連リンクを縦に再配置。
- CSS・JavaScriptのキャッシュバスターとService Workerのキャッシュ版を更新。

### Verification
- 全25ナビゲーションキーと画面定義の対応をソース上で照合。
- JavaScript / Service Worker構文、CSS括弧、HTML重複IDを検査。
- 公開ページのライブ表示はブラウザ取得不可のため未確認。実機での全操作試験も未実施。

# Changelog

## [v0.24.0] — 2026-12-22

### Layout & spacing
- 参考画像の情報設計を取り入れ、余白・整列・見出し階層・情報密度を全画面で再調整。
- ホームの準備デスク、予定、時間割、ショートカット、機能一覧の間隔とカード配置を整理。
- 各機能ページのタイトル、説明、入力欄、操作ボタン、保存一覧、ガイドの余白を統一。
- PC・タブレット・スマートフォンで列数、内側余白、操作領域を段階的に調整。
- 白を基調に深いグリーンをアクセントとして使用し、参考画面の落ち着いた業務ツール感を反映。
- BOARD STUDIOとDIGITAL BOARDは専用作業領域を維持しつつ、共通リリース番号を更新。

### Verification
- JavaScript / Service Worker構文、CSSの括弧整合性、HTMLの重複IDを検査。
- 実機ブラウザでの全画面目視・操作試験は未実施。

## v0.23.2 — 2026.12.22
- サイドバー26タブのアイコンを共通の線幅・サイズ・表示枠を持つSVGセットに統一。
- ホームのクイックアクセス・機能一覧も同じアイコン体系へ統一。
- ナビゲーションの選択状態をaria-currentにも反映し、タブ遷移時の現在地を明確化。
- 上部のメニュー・バックアップ・テーマ操作を共通SVGアイコンとフォーカス表示に統一。
- 詳細ページの主要ボタン・入力欄の高さ、角丸、フォーカス表示を整理。
- 起動時の表示バージョンをv0.23.2に修正。
- Service Workerの拡張子判定を修正し、静的ファイルのネットワーク優先取得対象を正確化。

## v0.23.1 — 2026.12.22
- Service Workerの静的ファイル配信をネットワーク優先に変更。古いCSS・JavaScriptが残り続ける問題を改善。
- オフライン時はキャッシュを利用し、オンライン復帰時は最新ファイルを取得。
- ワークスペースの入力欄・保存一覧・各見出し・ガイドを上端基準で配置。

## v0.23.0 — 2026.12.22
- 各ワークベンチの作成・保存一覧の比率と余白を再調整し、入力作業と記録確認の視線移動を改善。
- 保存一覧に更新日時順・古い順・タイトル順の並べ替えを追加。
- 保存した記録の複製操作を追加。元データを残したまま別案を作成可能。
- 本文の文字数カウンター、未保存状態の表示、編集状態の表示を追加。
- ⌘/Ctrl + Enterで保存できるショートカットを追加。
- 検索結果の件数と該当なし表示を改善。
- スマートフォンでは検索・並べ替え・記録操作を縦並び／押しやすい高さに調整。

## v0.22.0 — 2026.12.22
- サイドバーから開く全ワークベンチページを専用ワークスペース構成に刷新。
- ページごとの用途説明、入力例、入力ガイドを追加。
- 「新しく作成／保存した内容／使い方・注意」のページ内ナビゲーションを追加。
- 作成フォームと保存一覧をPCでは2列、タブレット・スマートフォンでは縦並びに調整。
- 保存件数をページ内タブに表示。
- 各ページのバージョン・キャッシュ参照を更新。

## v0.21.0 — 2026.12.22
- ホームに「今日・これからの予定」を追加。予定ページに登録した内容から今後7日間の予定を日付・時刻順に表示。
- 予定の追加・削除後にホームの予定一覧と概要件数を即時更新。
- 予定がない場合は登録ページへの導線を表示。
- メイン画面、BOARD STUDIO、操作画面、投影画面のバージョン表記とキャッシュ参照を統一。

# 更新履歴

## v0.20.0 — 2026.12.22
- 左サイドバーを業務カテゴリ別のナビゲーションに再設計。アイコン、選択状態、スクロール、固定フッターを整理。
- 重複していた上部カテゴリナビを廃止し、上部バーを現在地・検索・共通操作に集約。
- ホームと各ページの横幅、カード、一覧、余白を再調整。ホームの装飾ヒーローを外し、日常業務を中心に再構成。
- PC、タブレット、スマートフォンのレイアウトを再整理。


## v0.19.0 — 2026.12.22
- ホームに業務カテゴリの横断ナビゲーションを追加。
- 未完了タスク、保存資料、登録予定、お知らせの件数をまとめる本日の状況パネルを追加。
- 既存のローカル保存データを再利用し、各サマリーから該当機能へ移動できるよう改善。


## v0.18.1 — 2026.12.22
- デスクトップ表示でサイドバー幅と本文の左オフセットが一致しない問題を修正。
- Service Workerのキャッシュバージョンを更新し、旧CSSが残り続ける状態を解消。


## v0.18.1 — 2026.12.22
- 授業進行、板書共有、QR配布案、クラス管理、出欠・提出・採点補助、校内共有、定型業務、文章支援の各ページに作業ワークスペースを追加。
- 各ワークスペースで端末内保存、検索、編集、削除、JSON書き出しに対応。
- 公開プレビューであることと、実在する個人情報・機密情報を入力しない注意を明示。


## v0.17.1 — 2026.12.22
- タブレット幅（651〜850px）でサイドバーが画面を覆い、メニュー操作ができなくなる配置を修正。
- ヘッダーの検索欄・操作ボタンが小画面で押し出されないよう幅と表示優先度を調整。
- 機能詳細、ライブラリ、カード、入力欄の最小幅・折り返しを統一し、横方向の欠けを抑制。
- BOARD STUDIOのヘッダー高さと作業領域の計算を統一。タブレット幅でも授業設定パネルを開けるよう修正。
- DIGITAL BOARD表示画面で長い板書・画像が画面下に隠れないよう、縦方向の表示領域をスクロール可能に変更。
- 画面幅に応じてナビゲーション、ツールバー、カード、入力欄の配置を再調整。

## v0.17.0 — 2026.12.22
- BOARD STUDIOの授業ライブラリにJSON形式の書き出し・読み込みを追加。
- 保存済み授業ごとの書き出し・削除操作を追加。
- 読み込みファイルのサイズ・構造・ページ数を検証し、不正なデータの読み込みを防止。
- 授業データをファイル経由で別端末へ移せるように改善（リアルタイム同期ではありません）。



## v0.16.1 — 2026.12.22
- PC・タブレット・スマートフォンで発生しやすい横方向のはみ出しを抑制。
- ホーム、機能パネル、入力欄、カード、長いテキストの最小幅と折り返しを調整。
- BOARD STUDIOのツールバー・ページバー・キャンバス・インスペクターの幅と表示切替を再調整。
- DIGITAL BOARD操作画面の2カラム崩れ、狭幅での入力欄・タイマーのはみ出しを修正。



## v0.16.0 — 2026.12.22
- 教員の仕事の流れに沿ってホーム画面と機能一覧を再構成。
- サイドバー、ヘッダー、準備デスク、時間割、クイックアクセスの余白と階層を調整。
- 機能詳細、BOARD STUDIO、DIGITAL BOARD操作画面のレイアウトを統一。
- 白・黒・グレーを基調に、淡いアクセントカラーを控えめに使用。

| Changelog

## [v0.15.0] — 2026-12-22

### Layout redesign
- メイン画面の情報階層、サイドバー、ヘッダー、準備デスク、クイックアクセス、機能一覧の余白・幅・配置を全面調整。
- 装飾的なヒーロー領域をホームから外し、日々の教師業務に必要な情報を優先する構成に変更。
- 教材制作などの機能一覧を整理された行形式に変更し、カードの過剰な並列を抑制。
- BOARD STUDIOとDIGITAL BOARD操作画面の作業領域・ツール・インスペクターの配置を再調整。
- 白黒を基調とし、淡いパステルカラーは状態表示・選択表示に限定。



## [v0.14.2] — 2026-12-22

### Brand & Typography
- ブラウザタブのファビコンとアプリ共通アイコンを、白地に一本の鉛筆を配したシンプルなSVGへ刷新。
- 古いノート＋鉛筆アイコンへの参照を全ページから整理し、メイン・BOARD STUDIO・操作画面・投影画面のアイコンを統一。
- Klee Oneを見出し・ブランド表示に、Noto Sans JPを本文・操作UIに採用。Google Fontsはdisplay=swapで読み込み、利用できない場合はシステムフォントへフォールバック。



## [v0.14.1] — 2026-12-22

### Design
- 全体の基調を白・黒・グレーに統一し、パステルカラーは機能別の選択状態・小さなアクセントに限定。
- ホーム、各機能パネル、入力欄、タイマー、予定一覧、BOARD STUDIO、DIGITAL BOARD操作画面の背景・文字色・境界線を再整理。
- 投影用DIGITAL BOARDは従来どおり白背景・高コントラストを維持。



## [v0.14.0] — 2026-12-22

### Improved
- 全画面のナビゲーションをブラウザ履歴と連動。戻る・進む操作でも現在の機能を復元。
- モバイルメニューの開閉状態、画面外タップでの閉じる操作、フォーカス表示を改善。
- 教師業務カテゴリごとに淡いパステルアクセントを設定し、ナビ・カード・入力・ボタンの統一感を改善。
- メインアプリアイコンをパステルカラーのノート＋ペンのデザインに刷新。iOSホーム画面アイコンとPWAアイコンを更新。
- Service Workerによるコア画面・CSS・JavaScript・アイコンのキャッシュを追加。再訪時の読み込みとオフライン時の基本表示を補助。
- ページ表示アニメーション、モバイル余白、キーボードフォーカス、動きを減らす設定への対応を改善。

### Performance
- 外部フォント・外部スクリプトに依存せず、コア機能を同一オリジン内で読み込む構成を維持。
- 静的アセットをキャッシュし、更新時はバージョン付きキャッシュを入れ替える。

### Limitations
- ネットワーク品質、端末性能、GitHub Pagesの配信状況によって実際の読み込み時間は変わります。実機計測は別途必要です。
- Service Workerの初回登録にはオンライン接続が必要です。



## [v0.13.0] — 2026-12-22

### Added
- マイライブラリ：教材・テスト・授業計画・解答解説・文書を端末内に作成・保存・検索・編集・複製・削除・印刷。
- コマンドパレット：⌘K / Ctrl+Kで機能検索、クイック作成、バックアップ、BOARD STUDIO起動。
- ローカルデータのJSONバックアップ・復元（3MB上限、対象キーの限定、復元前確認）。
- 最近使った機能と保存資料のホーム表示。
- 授業タイマー（プリセット・一時停止・再開・リセット）を追加。
- スケジュールの予定登録・一覧・削除を追加。
- 校内お知らせ案の作成・重要固定・削除を追加。
- 表示テーマ切替、コンパクト表示設定、対応ブラウザ向けアプリ追加操作。

### Improved
- forio.teacherのアプリアイコン、PWAマニフェスト、テーマカラーを刷新。
- BOARD STUDIO・操作画面のブランド配色を統一。

### Limitations
- マイライブラリとバックアップは現在のブラウザ内のみ。複数端末・教員間同期、認証、学校単位のアクセス制御は未実装。
- 実在する生徒・教職員の個人情報や機密情報を公開プレビューに保存しないこと。


## [v0.12.0] — 2026-12-22

### Improved
- サイドバーを独立スクロール化し、カテゴリ見出し・機能ボタン・アカウント領域の間隔を整理。
- ヘッダーの検索欄、パンくず、ローカル状態表示の配置を再調整。
- ホームを「今日の準備デスク → よく使う機能」の順に整理し、重複した開発状況表示を削除。
- タスク、授業メモ、時間割カードの余白・入力欄・階層を統一。
- 機能詳細ページの見出し、説明、パネル、関連機能のレイアウトを改善。
- PC・タブレット・スマートフォンの幅に応じた余白とグリッドを再調整。
- ホーム、BOARD STUDIO、操作画面のバージョンをv0.12.0に統一。


## [v0.11.0] — 2026-12-22

### Improved
- 授業計画・教材・テスト・クラス・共有・AIなどの領域ごとに色を割り当て、現在地を識別しやすく改善。
- アクティブナビゲーション、ホバー、フォーカス、カードの階層と視認性を調整。
- ホームの準備デスクを淡いブルー・コーラル・グリーンのグラデーションで整理。
- 角丸・影・余白・操作状態を統一し、レスポンシブ表示を調整。
- ホーム・操作画面・BOARD STUDIOのバージョン表示をv0.11.0に更新。


## [v0.10.0] — 2026-12-22

### Improved
- DIGITAL BOARDの教室表示を全面整理し、先生が作成した板書・資料だけを表示する専用画面に変更。
- 表示画面からロゴ、ナビゲーション、操作UI、状態表示、時計・タイマーなどの装飾要素を除去。
- 板書テキストと資料画像を画面いっぱいに表示するディスプレイ専用レイアウトを追加。
- サイドナビゲーションのネットワーク共有の重複項目を解消。
- 全体バージョンをv0.10.0に統一。

### Limitations
- 現在の表示同期は同一ブラウザ内の保存・BroadcastChannelを使った試作。別端末・別ネットワーク同期は未実装。
- ディスプレイの実機・テレビ・プロジェクターでの検証は今後必要。


## [v0.9.0] — 2026-12-22

### Improved
- ナビゲーションを5つの教師業務領域とシステム設定に再編。
- 教材・プリント、テスト、解答解説、授業計画、授業進行、DIGITAL BOARD、板書共有、タイマー、QR配布、名簿、出欠、提出物、採点集計、校内お知らせ、教員間資料共有、スケジュール、共有ボード、ネットワーク共有、文書制作、データ整理、定型業務、AI文章支援を個別画面として整理。
- ネットワーク共有画面に端末登録、共有スペース、リアルタイム同期、権限管理の設計と未実装状態を明記。
- 設定画面をアカウント、表示、保存、端末、セキュリティに分割。



## [v0.8.0] — 2026-12-22

### Improved
- ホーム画面から装飾的なヒーロー、重複した機能一覧、開発状況カードを取り除き、今日の準備デスクと主要ショートカットを中心に再構成。
- 見出し、余白、カード密度を整理し、次の操作がすぐ分かるシンプルな表示に調整。
- 教員業務負担・校務DXの調査を踏まえ、製品課題と優先順位を `docs/PRODUCT-STRATEGY.md` に整理。

### Research
- OECD TALIS 2024、日本の教員の業務時間・ストレス要因を参照。
- 文部科学省の令和7年度働き方改革調査、校務DXに関する調査を参照。



## [v0.7.0] — 2026-12-22

### Added
- ホームに6時間分の「今日の時間割」入力欄を追加。
- 教科・クラスなどの自由入力とブラウザ内自動保存に対応。

### Improved
- アイボリー・セージ・アプリコットを基調とした柔らかい配色へ調整。
- カード、ナビゲーション、ボタン、入力欄の角丸・余白・ホバー状態を統一。
- 小画面では時間割を2列に切り替えるレスポンシブ表示を追加。



## [v0.6.0] — 2026-12-22

### Added
- ホーム画面に「今日の準備デスク」を追加。
- 今日やることの追加・完了・削除・進捗表示。
- 授業メモの入力文字数表示と自動保存。
- タスクと授業メモはブラウザ内に保存し、実在する生徒情報を扱わないローカル試作として実装。



## [v0.5.0] — 2026-12-22

### Improved
- アプリ全体の情報設計を「授業をつくる」「教室を運営する」「校内で共有する」に再編。
- サイドナビゲーションを短い日本語ラベルに整理。
- ホームに目的別の機能一覧と開発状態を追加。
- 機能検索を追加。`/`で検索欄へ移動、Escapeで検索解除。
- 小画面での検索欄・機能カードのレイアウトを調整。
- BOARD STUDIOの小画面ツールバーと表示密度を調整。



## [v0.4.0] — 2026-12-22

### Improved
- 全ページで共通のバージョン番号を表示し、トップページ最下部の更新履歴を最新版順に統一。
- スマートフォン・小型タブレットで授業設定パネルを開閉できるよう改善。
- ページ切替時の自動保存を追加。
- Ctrl / Command + S で保存、Ctrl / Command + Z でUndo、Shift併用でRedoに対応。
- Escapeキーでダイアログ・設定パネルを閉じられるよう改善。
- キーボードフォーカスの視認性を改善。



## [v0.3.0] — 2026-12-22

### Added
- forio.teacher専用のオリジナルアプリアイコンとWeb App Manifest。
- 独自配色（深い青緑・温かい白・黄土色）を採用。
- BOARD STUDIO編集画面を追加。
- ペン、マーカー、消しゴム、直線、四角形、円、テキストの描画ツール。
- 画像のページ配置、PDFプレビュー。
- 複数ページ管理、ページ移動、Undo/Redo。
- 授業ライブラリへの保存・呼び出し（ブラウザ内）。
- 全画面表示。

### Limitations
- QRペアリングと別端末・別ネットワークのリアルタイム同期は未実装。
- 授業ライブラリは現在のブラウザ内に保存。クラウド同期・アカウント間共有は未実装。
- PDFはプレビュー表示。PDFページを編集キャンバスへ直接変換する機能は未実装。
- ブラウザ・端末間の動作検証は今後必要。

## [v0.2.0] — 2026-12-22
- DIGITAL BOARDのテレビ表示専用ページと先生用コントロールページを追加。
- 同一ブラウザ内の別タブ間同期、タイマー、時計表示。

## [v0.1.0] — 2026-12-22
- 初期プロジェクト基盤、ダッシュボード、共通ナビゲーションを追加。
