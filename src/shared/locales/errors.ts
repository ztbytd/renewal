/** English, Traditional Chinese, Japanese, Korean, German, French, Spanish, Portuguese. */
export const errorMessages: Record<string, readonly string[]> = {
  'CSV 引号格式无效。': [
    'Invalid CSV quoting.',
    'CSV 引號格式無效。',
    'CSVの引用符形式が無効です。',
    'CSV 따옴표 형식이 올바르지 않습니다.',
    'Ungültige CSV-Anführungszeichen.',
    'Guillemets CSV invalides.',
    'Comillas CSV no válidas.',
    'Aspas CSV inválidas.'
  ],
  'CSV 文件不能超过 10 MB。': [
    'CSV files cannot exceed 10 MB.',
    'CSV 文件不能超過 10 MB。',
    'CSVファイルは10 MB以下にしてください。',
    'CSV 파일은 10 MB를 초과할 수 없습니다.',
    'CSV-Dateien dürfen 10 MB nicht überschreiten.',
    'Le fichier CSV ne doit pas dépasser 10 MB.',
    'El CSV no puede superar 10 MB.',
    'O CSV não pode exceder 10 MB.'
  ],
  'WebDAV 凭据无效或没有目录权限。': [
    'Invalid WebDAV credentials or no directory permission.',
    'WebDAV 憑據無效或沒有目錄權限。',
    'WebDAVの認証情報が無効か、ディレクトリへの権限がありません。',
    'WebDAV 인증 정보가 잘못되었거나 폴더 권한이 없습니다.',
    'Ungültige WebDAV-Zugangsdaten oder fehlende Verzeichnisrechte.',
    'Identifiants WebDAV invalides ou accès au dossier refusé.',
    'Credenciales WebDAV no válidas o sin permiso de acceso al directorio.',
    'Credenciais WebDAV inválidas ou sem permissão para a pasta.'
  ],
  'WebDAV 地址须为不含登录信息的 HTTPS 目录。': [
    'Use an HTTPS WebDAV directory URL without embedded credentials.',
    'WebDAV 地址須為不含登錄信息的 HTTPS 目錄。',
    'ログイン情報を含まないHTTPSのWebDAVディレクトリURLを指定してください。',
    '로그인 정보가 포함되지 않은 HTTPS WebDAV 폴더 주소를 사용하세요.',
    'Eine HTTPS-WebDAV-Verzeichnisadresse ohne eingebettete Zugangsdaten verwenden.',
    'Utilisez une URL de dossier WebDAV HTTPS sans identifiants intégrés.',
    'Usa una URL de directorio WebDAV HTTPS sin credenciales integradas.',
    'Use uma URL de pasta WebDAV HTTPS sem credenciais incorporadas.'
  ],
  'WebDAV 版本检查失败。': [
    'WebDAV version check failed.',
    'WebDAV 版本檢查失敗。',
    'WebDAVのバージョン確認に失敗しました。',
    'WebDAV 버전 확인에 실패했습니다.',
    'WebDAV-Versionsprüfung fehlgeschlagen.',
    'Échec du contrôle de version WebDAV.',
    'Error al comprobar la versión de WebDAV.',
    'Falha ao verificar a versão do WebDAV.'
  ],
  'WebDAV 读取校验失败。': [
    'WebDAV read verification failed.',
    'WebDAV 讀取校驗失敗。',
    'WebDAVの読み取り検証に失敗しました。',
    'WebDAV 읽기 검증에 실패했습니다.',
    'WebDAV-Leseprüfung fehlgeschlagen.',
    'Échec de la vérification de lecture WebDAV.',
    'Error al verificar la lectura de WebDAV.',
    'Falha na verificação de leitura do WebDAV.'
  ],
  '价格生效日期不能早于今天，历史账单可单独编辑。': [
    'The price effective date cannot be before today. Edit historical bills separately.',
    '價格生效日期不能早於今天，歷史賬單可單獨編輯。',
    '価格の適用日は今日以降にしてください。過去の請求は個別に編集できます。',
    '가격 적용일은 오늘 이전일 수 없습니다. 과거 청구서는 개별적으로 수정하세요.',
    'Das Preisdatum darf nicht vor heute liegen. Frühere Rechnungen separat bearbeiten.',
    "La date d'effet du prix ne peut précéder aujourd'hui. Modifiez les anciennes factures séparément.",
    'La fecha de vigencia no puede ser anterior a hoy. Edita las facturas históricas por separado.',
    'A vigência do preço não pode ser anterior a hoje. Edite as faturas antigas separadamente.'
  ],
  价格生效日期重复: [
    'Duplicate price effective date',
    '價格生效日期重複',
    '価格の適用日が重複しています',
    '가격 적용일이 중복되었습니다',
    'Doppeltes Preisgültigkeitsdatum',
    "Date d'effet du prix en double",
    'Fecha de vigencia del precio duplicada',
    'Data de vigência do preço duplicada'
  ],
  使用或决策记录缺少订阅: [
    'A usage or decision record has no subscription',
    '使用或決策記錄缺少訂閱',
    '利用または判断記録に対応するサブスクリプションがありません',
    '사용 또는 결정 기록에 연결된 구독이 없습니다',
    'Nutzungs- oder Entscheidungsdatensatz ohne Abonnement',
    "Un relevé d'utilisation ou de décision n'a pas d'abonnement",
    'Un registro de uso o decisión no tiene suscripción',
    'Um registro de uso ou decisão não tem assinatura'
  ],
  使用记录重复: [
    'Duplicate usage record',
    '使用記錄重複',
    '利用記録が重複しています',
    '사용 기록이 중복되었습니다',
    'Doppelter Nutzungsdatensatz',
    "Relevé d'utilisation en double",
    'Registro de uso duplicado',
    'Registro de uso duplicado'
  ],
  '其他设备已修改账本，请重新同步后重建。': [
    'Another device changed the ledger. Sync again before rebuilding.',
    '其他設備已修改賬本，請重新同步後重建。',
    '別のデバイスで台帳が変更されました。再同期してから再構築してください。',
    '다른 기기에서 장부를 변경했습니다. 다시 동기화한 후 재구축하세요.',
    'Ein anderes Gerät hat die Daten geändert. Vor dem Neuaufbau erneut synchronisieren.',
    'Un autre appareil a modifié le registre. Resynchronisez avant de le recréer.',
    'Otro dispositivo modificó el registro. Sincroniza de nuevo antes de reconstruirlo.',
    'Outro dispositivo alterou o registro. Sincronize novamente antes de reconstruir.'
  ],
  '冲突已经变化，请刷新。': [
    'The conflict has changed. Refresh to continue.',
    '衝突已經變化，請刷新。',
    '競合の内容が変わりました。更新してください。',
    '충돌 내용이 변경되었습니다. 새로 고침하세요.',
    'Der Konflikt hat sich geändert. Bitte aktualisieren.',
    'Le conflit a changé. Actualisez.',
    'El conflicto ha cambiado. Actualiza.',
    'O conflito mudou. Atualize.'
  ],
  决策记录重复: [
    'Duplicate decision record',
    '決策記錄重複',
    '判断記録が重複しています',
    '결정 기록이 중복되었습니다',
    'Doppelter Entscheidungsdatensatz',
    'Décision en double',
    'Registro de decisión duplicado',
    'Registro de decisão duplicado'
  ],
  '凭据过大。': [
    'Credentials are too large.',
    '憑據過大。',
    '認証情報のサイズが大きすぎます。',
    '인증 정보가 너무 큽니다.',
    'Zugangsdaten sind zu groß.',
    'Les identifiants sont trop volumineux.',
    'Las credenciales son demasiado grandes.',
    'As credenciais são muito grandes.'
  ],
  分类预算不能重复: [
    'Category budgets must not repeat',
    '分類預算不能重複',
    'カテゴリ予算は重複できません',
    '카테고리 예산은 중복될 수 없습니다',
    'Kategoriebudgets dürfen nicht doppelt vorkommen',
    'Les budgets par catégorie ne peuvent pas être dupliqués',
    'Los presupuestos por categoría no pueden repetirse',
    'Os orçamentos por categoria não podem se repetir'
  ],
  分类预算合计不能超过总预算: [
    'Category allocations cannot exceed the total budget',
    '分類預算合計不能超過總預算',
    'カテゴリ予算の合計は総予算を超えられません',
    '카테고리 예산 합계는 총예산을 초과할 수 없습니다',
    'Kategoriebudgets dürfen das Gesamtbudget nicht überschreiten',
    'Les allocations par catégorie ne peuvent dépasser le budget total',
    'Las asignaciones por categoría no pueden superar el presupuesto total',
    'As alocações por categoria não podem exceder o orçamento total'
  ],
  '副本需要其他加密密钥，或文件已损坏。': [
    'This copy needs a different encryption key, or the file is damaged.',
    '副本需要其他加密密鑰，或文件已損壞。',
    'このコピーには別の暗号鍵が必要か、ファイルが破損しています。',
    '이 사본에는 다른 암호화 키가 필요하거나 파일이 손상되었습니다.',
    'Diese Kopie benötigt einen anderen Schlüssel oder ist beschädigt.',
    'Cette copie nécessite une autre clé ou le fichier est endommagé.',
    'Esta copia necesita otra clave de cifrado o está dañada.',
    'Esta cópia precisa de outra chave de criptografia ou está danificada.'
  ],
  '加密内容无效。': [
    'Invalid encrypted content.',
    '加密內容無效。',
    '暗号化内容が無効です。',
    '암호화된 내용이 올바르지 않습니다.',
    'Ungültiger verschlüsselter Inhalt.',
    'Contenu chiffré invalide.',
    'Contenido cifrado no válido.',
    'Conteúdo criptografado inválido.'
  ],
  '加密备份格式不受支持或文件已损坏。': [
    'Unsupported encrypted backup format or damaged file.',
    '加密備份格式不受支持或文件已損壞。',
    '暗号化バックアップの形式が未対応か、ファイルが破損しています。',
    '지원되지 않는 암호화 백업 형식이거나 파일이 손상되었습니다.',
    'Nicht unterstütztes verschlüsseltes Backup-Format oder beschädigte Datei.',
    'Format de sauvegarde chiffrée non pris en charge ou fichier endommagé.',
    'Formato de copia cifrada no compatible o archivo dañado.',
    'Formato de backup criptografado não compatível ou arquivo danificado.'
  ],
  '加密备份格式无效。': [
    'Invalid encrypted backup format.',
    '加密備份格式無效。',
    '暗号化バックアップの形式が無効です。',
    '암호화 백업 형식이 올바르지 않습니다.',
    'Ungültiges verschlüsseltes Backup-Format.',
    'Format de sauvegarde chiffrée invalide.',
    'Formato de copia cifrada no válido.',
    'Formato de backup criptografado inválido.'
  ],
  '加密数据库验证失败。': [
    'Encrypted database verification failed.',
    '加密數據庫驗證失敗。',
    '暗号化データベースの検証に失敗しました。',
    '암호화 데이터베이스 검증에 실패했습니다.',
    'Prüfung der verschlüsselten Datenbank fehlgeschlagen.',
    'Échec de la vérification de la base chiffrée.',
    'Error al verificar la base de datos cifrada.',
    'Falha na verificação do banco de dados criptografado.'
  ],
  '加密账本需要先配置加密备份，无法改为明文保存。': [
    'Configure encrypted backups for this encrypted ledger. Plaintext saving is unavailable.',
    '加密賬本需要先配置加密備份，無法改為明文保存。',
    '暗号化台帳には暗号化バックアップを設定してください。平文では保存できません。',
    '암호화된 장부에는 먼저 암호화 백업을 설정해야 합니다. 일반 텍스트로 저장할 수 없습니다.',
    'Für das verschlüsselte Datenbuch zuerst verschlüsselte Backups einrichten. Klartext ist nicht möglich.',
    "Configurez des sauvegardes chiffrées pour ce registre chiffré. L'enregistrement en clair est indisponible.",
    'Configura copias cifradas para este registro cifrado. No se puede guardar en texto sin cifrar.',
    'Configure backups criptografados para este registro criptografado. Não é possível salvar em texto simples.'
  ],
  '单元格内容超过 10,000 字符。': [
    'A cell exceeds 10,000 characters.',
    '單元格內容超過 10,000 字符。',
    'セルの内容が10,000文字を超えています。',
    '셀 내용이 10,000자를 초과합니다.',
    'Eine Zelle überschreitet 10.000 Zeichen.',
    'Une cellule dépasse 10 000 caractères.',
    'Una celda supera los 10.000 caracteres.',
    'Uma célula excede 10.000 caracteres.'
  ],
  历史折算金额与原币金额不一致: [
    'Historical conversion conflicts with the original-currency amount',
    '歷史折算金額與原幣金額不一致',
    '過去の換算額と元通貨額が一致しません',
    '과거 환산 금액과 원래 통화 금액이 일치하지 않습니다',
    'Historischer Umrechnungsbetrag passt nicht zum Originalbetrag',
    "La conversion historique ne correspond pas au montant d'origine",
    'La conversión histórica no coincide con el importe original',
    'A conversão histórica não corresponde ao valor original'
  ],
  变更记录缺少所属账单: [
    'A change record has no associated bill',
    '變更記錄缺少所屬賬單',
    '変更記録に対応する請求がありません',
    '변경 기록에 연결된 청구서가 없습니다',
    'Änderungsdatensatz ohne zugehörige Rechnung',
    "Une modification n'a pas de facture associée",
    'Un cambio no tiene factura asociada',
    'Uma alteração não tem fatura associada'
  ],
  '同名加密备份已存在，请先检查备份历史。': [
    'An encrypted backup with this name exists. Check backup history first.',
    '同名加密備份已存在，請先檢查備份歷史。',
    '同名の暗号化バックアップがあります。先に履歴を確認してください。',
    '같은 이름의 암호화 백업이 있습니다. 먼저 백업 기록을 확인하세요.',
    'Ein verschlüsseltes Backup dieses Namens existiert. Zuerst den Verlauf prüfen.',
    "Une sauvegarde chiffrée de ce nom existe. Vérifiez d'abord l'historique.",
    'Ya existe una copia cifrada con este nombre. Revisa primero el historial.',
    'Já existe um backup criptografado com esse nome. Verifique primeiro o histórico.'
  ],
  '同步历史达到限制，请重建同步空间。': [
    'Sync history reached its limit. Rebuild the sync space.',
    '同步歷史達到限制，請重建同步空間。',
    '同期履歴が上限に達しました。同期スペースを再構築してください。',
    '동기화 기록이 한도에 도달했습니다. 동기화 공간을 재구축하세요.',
    'Synchronisationsverlauf am Limit. Den Synchronisationsbereich neu aufbauen.',
    "L'historique de synchronisation atteint sa limite. Recréez l'espace.",
    'El historial alcanzó el límite. Reconstruye el espacio de sincronización.',
    'O histórico atingiu o limite. Reconstrua o espaço de sincronização.'
  ],
  '同步密钥无效。': [
    'Invalid sync key.',
    '同步密鑰無效。',
    '同期キーが無効です。',
    '동기화 키가 올바르지 않습니다.',
    'Ungültiger Synchronisationsschlüssel.',
    'Clé de synchronisation invalide.',
    'Clave de sincronización no válida.',
    'Chave de sincronização inválida.'
  ],
  '同步数据格式不兼容，请升级应用或检查远端文件。': [
    'Incompatible sync format. Update the app or check the remote file.',
    '同步數據格式不兼容，請升級應用或檢查遠端文件。',
    '同期形式に互換性がありません。アプリを更新するかリモートファイルを確認してください。',
    '동기화 형식이 호환되지 않습니다. 앱을 업데이트하거나 원격 파일을 확인하세요.',
    'Inkompatibles Synchronisationsformat. App aktualisieren oder entfernte Datei prüfen.',
    "Format de synchronisation incompatible. Mettez l'application à jour ou vérifiez le fichier distant.",
    'Formato de sincronización incompatible. Actualiza la aplicación o revisa el archivo remoto.',
    'Formato de sincronização incompatível. Atualize o aplicativo ou verifique o arquivo remoto.'
  ],
  '同步文件名无效。': [
    'Invalid sync filename.',
    '同步文件名無效。',
    '同期ファイル名が無効です。',
    '동기화 파일 이름이 올바르지 않습니다.',
    'Ungültiger Synchronisationsdateiname.',
    'Nom de fichier de synchronisation invalide.',
    'Nombre de archivo de sincronización no válido.',
    'Nome de arquivo de sincronização inválido.'
  ],
  '同步账本不存在。': [
    'The sync ledger does not exist.',
    '同步賬本不存在。',
    '同期台帳がありません。',
    '동기화 장부가 없습니다.',
    'Das synchronisierte Datenbuch existiert nicht.',
    "Le registre synchronisé n'existe pas.",
    'El registro sincronizado no existe.',
    'O registro sincronizado não existe.'
  ],
  '同步账本超过大小限制。': [
    'The sync ledger exceeds the size limit.',
    '同步賬本超過大小限制。',
    '同期台帳がサイズ上限を超えています。',
    '동기화 장부가 크기 제한을 초과합니다.',
    'Das synchronisierte Datenbuch überschreitet das Größenlimit.',
    'Le registre synchronisé dépasse la taille limite.',
    'El registro sincronizado supera el límite de tamaño.',
    'O registro sincronizado excede o limite de tamanho.'
  ],
  '同步账本身份无效。': [
    'Invalid sync ledger identity.',
    '同步賬本身份無效。',
    '同期台帳の識別情報が無効です。',
    '동기화 장부의 식별 정보가 올바르지 않습니다.',
    'Ungültige Identität des synchronisierten Datenbuchs.',
    'Identité du registre synchronisé invalide.',
    'Identidad del registro sincronizado no válida.',
    'Identidade do registro sincronizado inválida.'
  ],
  '同步需要新版完整账本。': [
    'Sync requires a complete ledger in the newer format.',
    '同步需要新版完整賬本。',
    '同期には新形式の完全な台帳が必要です。',
    '동기화하려면 새 형식의 전체 장부가 필요합니다.',
    'Synchronisation erfordert ein vollständiges Datenbuch im neueren Format.',
    'La synchronisation nécessite un registre complet au nouveau format.',
    'La sincronización requiere un registro completo en el formato nuevo.',
    'A sincronização requer um registro completo no formato novo.'
  ],
  '名称对应多个订阅，请选择具体订阅。': [
    'This name matches multiple subscriptions. Choose one.',
    '名稱對應多個訂閱，請選擇具體訂閱。',
    '同じ名前のサブスクリプションが複数あります。対象を選んでください。',
    '이름이 여러 구독과 일치합니다. 구체적인 구독을 선택하세요.',
    'Mehrere Abonnements haben diesen Namen. Eines auswählen.',
    'Ce nom correspond à plusieurs abonnements. Sélectionnez-en un.',
    'Este nombre coincide con varias suscripciones. Elige una.',
    'Este nome corresponde a várias assinaturas. Escolha uma.'
  ],
  '图标须为有效的本地 PNG 图片': [
    'The icon must be a valid local PNG image',
    '圖標須為有效的本地 PNG 圖片',
    'アイコンには有効なローカルPNG画像を使用してください',
    '아이콘은 올바른 로컬 PNG 이미지여야 합니다',
    'Das Symbol muss ein gültiges lokales PNG-Bild sein',
    "L'icône doit être une image PNG locale valide",
    'El icono debe ser una imagen PNG local válida',
    'O ícone deve ser uma imagem PNG local válida'
  ],
  '图片不能超过 5 MB，请选择较小的图片。': [
    'Images cannot exceed 5 MB. Choose a smaller image.',
    '圖片不能超過 5 MB，請選擇較小的圖片。',
    '画像は5 MB以下にしてください。小さい画像を選んでください。',
    '이미지는 5 MB를 초과할 수 없습니다. 더 작은 이미지를 선택하세요.',
    'Bilder dürfen 5 MB nicht überschreiten. Ein kleineres Bild wählen.',
    "L'image ne doit pas dépasser 5 MB. Choisissez une image plus petite.",
    'La imagen no puede superar 5 MB. Elige una más pequeña.',
    'A imagem não pode exceder 5 MB. Escolha uma menor.'
  ],
  '备份中包含重复 ID': [
    'The backup contains duplicate IDs',
    '備份中包含重複 ID',
    'バックアップに重複IDがあります',
    '백업에 중복 ID가 있습니다',
    'Das Backup enthält doppelte IDs',
    'La sauvegarde contient des identifiants en double',
    'La copia contiene ID duplicados',
    'O backup contém IDs duplicados'
  ],
  备份中包含重复周期账单: [
    'The backup contains duplicate recurring bills',
    '備份中包含重複週期賬單',
    'バックアップに重複する定期請求があります',
    '백업에 중복 정기 청구서가 있습니다',
    'Das Backup enthält doppelte periodische Rechnungen',
    'La sauvegarde contient des factures périodiques en double',
    'La copia contiene facturas periódicas duplicadas',
    'O backup contém faturas recorrentes duplicadas'
  ],
  备份中包含重复记录: [
    'The backup contains duplicate records',
    '備份中包含重複記錄',
    'バックアップに重複記録があります',
    '백업에 중복 기록이 있습니다',
    'Das Backup enthält doppelte Datensätze',
    'La sauvegarde contient des enregistrements en double',
    'La copia contiene registros duplicados',
    'O backup contém registros duplicados'
  ],
  '备份凭据无效，请重新设置密码。': [
    'Invalid backup credentials. Set the password again.',
    '備份憑據無效，請重新設置密碼。',
    'バックアップの認証情報が無効です。パスワードを再設定してください。',
    '백업 인증 정보가 올바르지 않습니다. 비밀번호를 다시 설정하세요.',
    'Ungültige Backup-Zugangsdaten. Passwort erneut festlegen.',
    'Identifiants de sauvegarde invalides. Redéfinissez le mot de passe.',
    'Credenciales de copia no válidas. Configura de nuevo la contraseña.',
    'Credenciais de backup inválidas. Defina a senha novamente.'
  ],
  '备份失败，请检查目录权限与剩余空间。': [
    'Backup failed. Check directory permissions and free space.',
    '備份失敗，請檢查目錄權限與剩餘空間。',
    'バックアップに失敗しました。フォルダーの権限と空き容量を確認してください。',
    '백업에 실패했습니다. 폴더 권한과 여유 공간을 확인하세요.',
    'Backup fehlgeschlagen. Verzeichnisrechte und freien Speicher prüfen.',
    "Échec de la sauvegarde. Vérifiez les droits du dossier et l'espace libre.",
    'Error al crear la copia. Comprueba los permisos y el espacio disponible.',
    'Falha no backup. Verifique as permissões da pasta e o espaço livre.'
  ],
  '备份文件名无效。': [
    'Invalid backup filename.',
    '備份文件名無效。',
    'バックアップファイル名が無効です。',
    '백업 파일 이름이 올바르지 않습니다.',
    'Ungültiger Backup-Dateiname.',
    'Nom du fichier de sauvegarde invalide.',
    'Nombre de archivo de copia no válido.',
    'Nome de arquivo de backup inválido.'
  ],
  '备份文件无法读取，请检查文件格式。': [
    'Cannot read the backup. Check its file format.',
    '備份文件無法讀取，請檢查文件格式。',
    'バックアップを読み取れません。ファイル形式を確認してください。',
    '백업을 읽을 수 없습니다. 파일 형식을 확인하세요.',
    'Backup nicht lesbar. Dateiformat prüfen.',
    'Impossible de lire la sauvegarde. Vérifiez son format.',
    'No se puede leer la copia. Comprueba su formato.',
    'Não foi possível ler o backup. Verifique o formato.'
  ],
  '备份文件超过大小限制。': [
    'The backup file exceeds the size limit.',
    '備份文件超過大小限制。',
    'バックアップファイルがサイズ上限を超えています。',
    '백업 파일이 크기 제한을 초과합니다.',
    'Die Backup-Datei überschreitet das Größenlimit.',
    'Le fichier de sauvegarde dépasse la taille limite.',
    'La copia supera el límite de tamaño.',
    'O arquivo de backup excede o limite de tamanho.'
  ],
  '字段映射包含无效或重复列。': [
    'Field mapping contains invalid or duplicate columns.',
    '字段映射包含無效或重複列。',
    '項目の対応付けに無効または重複した列があります。',
    '필드 매핑에 잘못되었거나 중복된 열이 있습니다.',
    'Die Feldzuordnung enthält ungültige oder doppelte Spalten.',
    'La correspondance des champs contient des colonnes invalides ou en double.',
    'La asignación de campos contiene columnas no válidas o duplicadas.',
    'O mapeamento de campos contém colunas inválidas ou duplicadas.'
  ],
  '存在未完成的密钥迁移。': [
    'A key migration is unfinished.',
    '存在未完成的密鑰遷移。',
    '未完了の鍵移行があります。',
    '완료되지 않은 키 마이그레이션이 있습니다.',
    'Eine Schlüsselmigration ist unvollständig.',
    "Une migration de clé n'est pas terminée.",
    'Hay una migración de clave sin terminar.',
    'Há uma migração de chave incompleta.'
  ],
  '完整恢复需要 v0.4 或更新版本导出的新版备份。': [
    'Full restore requires a backup exported by v0.4 or later.',
    '完整恢復需要 v0.4 或更新版本導出的新版備份。',
    '完全復元にはv0.4以降で出力したバックアップが必要です。',
    '전체 복원에는 v0.4 이상에서 내보낸 백업이 필요합니다.',
    'Vollständige Wiederherstellung erfordert ein Backup aus v0.4 oder neuer.',
    'La restauration complète nécessite une sauvegarde exportée par v0.4 ou plus récent.',
    'La restauración completa requiere una copia exportada por v0.4 o posterior.',
    'A restauração completa requer um backup exportado pela v0.4 ou posterior.'
  ],
  '密钥无效。': [
    'Invalid key.',
    '密鑰無效。',
    '鍵が無効です。',
    '키가 올바르지 않습니다.',
    'Ungültiger Schlüssel.',
    'Clé invalide.',
    'Clave no válida.',
    'Chave inválida.'
  ],
  导入批次重复: [
    'Duplicate import batch',
    '導入批次重複',
    'インポートのバッチが重複しています',
    '가져오기 배치가 중복되었습니다',
    'Doppelter Importstapel',
    "Lot d'importation en double",
    'Lote de importación duplicado',
    'Lote de importação duplicado'
  ],
  '导入预览已过期，请重新检查。': [
    'The import preview expired. Review it again.',
    '導入預覽已過期，請重新檢查。',
    'インポートのプレビューが期限切れです。再確認してください。',
    '가져오기 미리보기가 만료되었습니다. 다시 확인하세요.',
    'Importvorschau abgelaufen. Erneut prüfen.',
    "L'aperçu d'importation a expiré. Vérifiez-le à nouveau.",
    'La vista previa de importación caducó. Revísala de nuevo.',
    'A prévia de importação expirou. Revise novamente.'
  ],
  '恢复副本无效。': [
    'Invalid recovery copy.',
    '恢復副本無效。',
    '復元用コピーが無効です。',
    '복구 사본이 올바르지 않습니다.',
    'Ungültige Wiederherstellungskopie.',
    'Copie de récupération invalide.',
    'Copia de recuperación no válida.',
    'Cópia de recuperação inválida.'
  ],
  '恢复预览已过期，请重新选择备份。': [
    'The restore preview expired. Select the backup again.',
    '恢復預覽已過期，請重新選擇備份。',
    '復元プレビューが期限切れです。バックアップを再選択してください。',
    '복원 미리보기가 만료되었습니다. 백업을 다시 선택하세요.',
    'Wiederherstellungsvorschau abgelaufen. Backup erneut auswählen.',
    "L'aperçu de restauration a expiré. Sélectionnez à nouveau la sauvegarde.",
    'La vista previa de restauración caducó. Vuelve a seleccionar la copia.',
    'A prévia de restauração expirou. Selecione o backup novamente.'
  ],
  '数据列数超过标题列数，请检查分隔符和引号。': [
    'Data has more columns than the header. Check delimiters and quotes.',
    '數據列數超過標題列數，請檢查分隔符和引號。',
    'データの列数が見出しより多くなっています。区切り文字と引用符を確認してください。',
    '데이터 열 수가 헤더보다 많습니다. 구분 기호와 따옴표를 확인하세요.',
    'Mehr Datenspalten als Kopfspalten. Trennzeichen und Anführungszeichen prüfen.',
    "Les données ont plus de colonnes que l'en-tête. Vérifiez séparateurs et guillemets.",
    'Hay más columnas de datos que de encabezado. Comprueba delimitadores y comillas.',
    'Os dados têm mais colunas que o cabeçalho. Verifique delimitadores e aspas.'
  ],
  '数据库关联文件无效，已停止恢复。': [
    'Invalid database companion files. Restore stopped.',
    '數據庫關聯文件無效，已停止恢復。',
    'データベースの関連ファイルが無効です。復元を停止しました。',
    '데이터베이스 관련 파일이 올바르지 않습니다. 복원을 중지했습니다.',
    'Ungültige Datenbank-Begleitdateien. Wiederherstellung gestoppt.',
    'Fichiers associés à la base invalides. Restauration arrêtée.',
    'Archivos asociados a la base de datos no válidos. Restauración detenida.',
    'Arquivos associados ao banco de dados inválidos. Restauração interrompida.'
  ],
  '数据库结构不兼容，请使用对应版本的 Renewal。': [
    'Incompatible database schema. Use the matching Renewal version.',
    '數據庫結構不兼容，請使用對應版本的 Renewal。',
    'データベース構造に互換性がありません。対応するRenewalのバージョンを使用してください。',
    '데이터베이스 구조가 호환되지 않습니다. 해당 Renewal 버전을 사용하세요.',
    'Inkompatibles Datenbankschema. Passende Renewal-Version verwenden.',
    'Schéma de base incompatible. Utilisez la version correspondante de Renewal.',
    'Esquema de base de datos incompatible. Usa la versión correspondiente de Renewal.',
    'Estrutura do banco incompatível. Use a versão correspondente do Renewal.'
  ],
  '文件中多行更新同一订阅，请保留其中一行。': [
    'Multiple rows update the same subscription. Keep one row.',
    '文件中多行更新同一訂閱，請保留其中一行。',
    '複数行が同じサブスクリプションを更新します。1行だけ残してください。',
    '여러 행이 같은 구독을 업데이트합니다. 한 행만 남기세요.',
    'Mehrere Zeilen ändern dasselbe Abonnement. Nur eine behalten.',
    'Plusieurs lignes modifient le même abonnement. Gardez-en une.',
    'Varias filas actualizan la misma suscripción. Conserva una.',
    'Várias linhas atualizam a mesma assinatura. Mantenha apenas uma.'
  ],
  '文件中多行更新同一账单，请保留其中一行。': [
    'Multiple rows update the same bill. Keep one row.',
    '文件中多行更新同一賬單，請保留其中一行。',
    '複数行が同じ請求を更新します。1行だけ残してください。',
    '여러 행이 같은 청구서를 업데이트합니다. 한 행만 남기세요.',
    'Mehrere Zeilen ändern dieselbe Rechnung. Nur eine behalten.',
    'Plusieurs lignes modifient la même facture. Gardez-en une.',
    'Varias filas actualizan la misma factura. Conserva una.',
    'Várias linhas atualizam a mesma fatura. Mantenha apenas uma.'
  ],
  '文件包含无效字符，请检查编码。': [
    'The file contains invalid characters. Check its encoding.',
    '文件包含無效字符，請檢查編碼。',
    'ファイルに無効な文字があります。文字コードを確認してください。',
    '파일에 잘못된 문자가 있습니다. 인코딩을 확인하세요.',
    'Die Datei enthält ungültige Zeichen. Kodierung prüfen.',
    "Le fichier contient des caractères invalides. Vérifiez l'encodage.",
    'El archivo contiene caracteres no válidos. Comprueba la codificación.',
    'O arquivo contém caracteres inválidos. Verifique a codificação.'
  ],
  '文件已过期，请重新选择。': [
    'The file selection expired. Select the file again.',
    '文件已過期，請重新選擇。',
    'ファイル選択が期限切れです。再選択してください。',
    '파일 선택이 만료되었습니다. 다시 선택하세요.',
    'Dateiauswahl abgelaufen. Datei erneut auswählen.',
    'La sélection du fichier a expiré. Sélectionnez-le à nouveau.',
    'La selección de archivo caducó. Vuelve a seleccionarlo.',
    'A seleção do arquivo expirou. Selecione novamente.'
  ],
  '文件损坏、格式不受支持或无法读取。': [
    'The file is damaged, unsupported, or unreadable.',
    '文件損壞、格式不受支持或無法讀取。',
    'ファイルが破損しているか、形式が未対応か、読み取れません。',
    '파일이 손상되었거나 지원되지 않는 형식이거나 읽을 수 없습니다.',
    'Die Datei ist beschädigt, nicht unterstützt oder nicht lesbar.',
    'Le fichier est endommagé, non pris en charge ou illisible.',
    'El archivo está dañado, no es compatible o no se puede leer.',
    'O arquivo está danificado, não é compatível ou não pode ser lido.'
  ],
  '文件编码无效。': [
    'Invalid file encoding.',
    '文件編碼無效。',
    'ファイルの文字コードが無効です。',
    '파일 인코딩이 올바르지 않습니다.',
    'Ungültige Dateikodierung.',
    'Encodage du fichier invalide.',
    'Codificación del archivo no válida.',
    'Codificação do arquivo inválida.'
  ],
  '文件超过大小限制。': [
    'The file exceeds the size limit.',
    '文件超過大小限制。',
    'ファイルがサイズ上限を超えています。',
    '파일이 크기 제한을 초과합니다.',
    'Die Datei überschreitet das Größenlimit.',
    'Le fichier dépasse la taille limite.',
    'El archivo supera el límite de tamaño.',
    'O arquivo excede o limite de tamanho.'
  ],
  '文件选择已过期，请重新选择备份。': [
    'The file selection expired. Select the backup again.',
    '文件選擇已過期，請重新選擇備份。',
    'ファイル選択が期限切れです。バックアップを再選択してください。',
    '파일 선택이 만료되었습니다. 백업을 다시 선택하세요.',
    'Dateiauswahl abgelaufen. Backup erneut auswählen.',
    'La sélection a expiré. Sélectionnez à nouveau la sauvegarde.',
    'La selección caducó. Vuelve a seleccionar la copia.',
    'A seleção expirou. Selecione o backup novamente.'
  ],
  '文件需要包含标题行和至少一行数据。': [
    'The file needs a header and at least one data row.',
    '文件需要包含標題行和至少一行數據。',
    'ファイルには見出し行と1行以上のデータが必要です。',
    '파일에는 헤더와 한 행 이상의 데이터가 필요합니다.',
    'Die Datei benötigt eine Kopfzeile und mindestens eine Datenzeile.',
    'Le fichier doit contenir un en-tête et au moins une ligne de données.',
    'El archivo necesita un encabezado y al menos una fila de datos.',
    'O arquivo precisa de um cabeçalho e ao menos uma linha de dados.'
  ],
  '无法保存同步数据。': [
    'Cannot save sync data.',
    '無法保存同步數據。',
    '同期データを保存できません。',
    '동기화 데이터를 저장할 수 없습니다.',
    'Synchronisationsdaten können nicht gespeichert werden.',
    "Impossible d'enregistrer les données synchronisées.",
    'No se pueden guardar los datos de sincronización.',
    'Não foi possível salvar os dados de sincronização.'
  ],
  '无法打开备份目录。': [
    'Cannot open the backup directory.',
    '無法打開備份目錄。',
    'バックアップフォルダーを開けません。',
    '백업 폴더를 열 수 없습니다.',
    'Backup-Verzeichnis kann nicht geöffnet werden.',
    "Impossible d'ouvrir le dossier de sauvegarde.",
    'No se puede abrir el directorio de copias.',
    'Não foi possível abrir a pasta de backups.'
  ],
  '无法打开第三方许可文件。': [
    'Cannot open the third-party license file.',
    '無法打開第三方許可文件。',
    '第三者ライセンスのファイルを開けません。',
    '타사 라이선스 파일을 열 수 없습니다.',
    'Datei mit Drittanbieter-Lizenzen kann nicht geöffnet werden.',
    "Impossible d'ouvrir les licences tierces.",
    'No se puede abrir el archivo de licencias de terceros.',
    'Não foi possível abrir o arquivo de licenças de terceiros.'
  ],
  '无法按所选编码读取文件，请切换编码。': [
    'Cannot read the file with this encoding. Choose another encoding.',
    '無法按所選編碼讀取文件，請切換編碼。',
    '選択した文字コードで読み取れません。別の文字コードを選んでください。',
    '선택한 인코딩으로 파일을 읽을 수 없습니다. 다른 인코딩을 선택하세요.',
    'Datei mit dieser Kodierung nicht lesbar. Andere Kodierung wählen.',
    'Impossible de lire avec cet encodage. Choisissez-en un autre.',
    'No se puede leer con esta codificación. Elige otra.',
    'Não foi possível ler com esta codificação. Escolha outra.'
  ],
  '无法读取同步数据。': [
    'Cannot read sync data.',
    '無法讀取同步數據。',
    '同期データを読み取れません。',
    '동기화 데이터를 읽을 수 없습니다.',
    'Synchronisationsdaten können nicht gelesen werden.',
    'Impossible de lire les données synchronisées.',
    'No se pueden leer los datos de sincronización.',
    'Não foi possível ler os dados de sincronização.'
  ],
  '无法读取本机备份凭据，请在数据与备份中重新设置密码。': [
    'Cannot read local backup credentials. Reset the password in Data and backups.',
    '無法讀取本機備份憑據，請在數據與備份中重新設置密碼。',
    'この端末のバックアップ認証情報を読み取れません。「データとバックアップ」でパスワードを再設定してください。',
    '이 기기의 백업 인증 정보를 읽을 수 없습니다. 데이터 및 백업에서 비밀번호를 다시 설정하세요.',
    'Lokale Backup-Zugangsdaten nicht lesbar. Passwort unter Daten und Backups neu setzen.',
    'Identifiants locaux illisibles. Redéfinissez le mot de passe dans Données et sauvegardes.',
    'No se pueden leer las credenciales locales. Restablece la contraseña en Datos y copias.',
    'Não foi possível ler as credenciais locais. Redefina a senha em Dados e backups.'
  ],
  '无法读取这张图片，请选择 PNG 或 JPG 图片。': [
    'Cannot read this image. Choose a PNG or JPG image.',
    '無法讀取這張圖片，請選擇 PNG 或 JPG 圖片。',
    'この画像を読み取れません。PNGまたはJPG画像を選んでください。',
    '이미지를 읽을 수 없습니다. PNG 또는 JPG 이미지를 선택하세요.',
    'Bild nicht lesbar. Ein PNG- oder JPG-Bild wählen.',
    'Impossible de lire cette image. Choisissez une image PNG ou JPG.',
    'No se puede leer esta imagen. Elige una imagen PNG o JPG.',
    'Não foi possível ler esta imagem. Escolha uma imagem PNG ou JPG.'
  ],
  '无法验证本机备份凭据。': [
    'Cannot verify local backup credentials.',
    '無法驗證本機備份憑據。',
    'この端末のバックアップ認証情報を検証できません。',
    '이 기기의 백업 인증 정보를 검증할 수 없습니다.',
    'Lokale Backup-Zugangsdaten können nicht geprüft werden.',
    'Impossible de vérifier les identifiants de sauvegarde locaux.',
    'No se pueden verificar las credenciales locales de copia.',
    'Não foi possível verificar as credenciais locais de backup.'
  ],
  '日期须为 YYYY-MM-DD；日/月有歧义时请选择日期顺序。': [
    'Use YYYY-MM-DD, or choose a date order when day/month is ambiguous.',
    '日期須為 YYYY-MM-DD；日/月有歧義時請選擇日期順序。',
    '日付はYYYY-MM-DD形式にするか、日と月が曖昧な場合は順序を選んでください。',
    'YYYY-MM-DD 형식을 사용하거나 일/월이 모호하면 날짜 순서를 선택하세요.',
    'YYYY-MM-DD verwenden oder bei mehrdeutigem Tag/Monat die Reihenfolge wählen.',
    "Utilisez YYYY-MM-DD ou choisissez l'ordre si jour et mois sont ambigus.",
    'Usa YYYY-MM-DD o elige el orden si día y mes son ambiguos.',
    'Use YYYY-MM-DD ou escolha a ordem se dia e mês forem ambíguos.'
  ],
  '旧恢复文件校验失败。': [
    'Old recovery file verification failed.',
    '舊恢復文件校驗失敗。',
    '古い復元ファイルの検証に失敗しました。',
    '이전 복구 파일 검증에 실패했습니다.',
    'Prüfung der alten Wiederherstellungsdatei fehlgeschlagen.',
    "Échec de vérification de l'ancien fichier de récupération.",
    'Error al verificar el archivo de recuperación anterior.',
    'Falha ao verificar o arquivo de recuperação antigo.'
  ],
  '暂时无法获取汇率，请联网后重试。': [
    'Rates are unavailable. Connect to the internet and retry.',
    '暫時無法獲取匯率，請聯網後重試。',
    '為替レートを取得できません。接続を確認して再試行してください。',
    '환율을 가져올 수 없습니다. 인터넷에 연결한 후 다시 시도하세요.',
    'Wechselkurse nicht abrufbar. Internetverbindung herstellen und erneut versuchen.',
    'Taux indisponibles. Connectez-vous à Internet et réessayez.',
    'No hay tipos de cambio disponibles. Conéctate a Internet y reintenta.',
    'Cotações indisponíveis. Conecte-se à internet e tente novamente.'
  ],
  '更新价格的生效日期不能早于今天。': [
    'The updated price cannot take effect before today.',
    '更新價格的生效日期不能早於今天。',
    '更新価格の適用日は今日以降にしてください。',
    '변경 가격의 적용일은 오늘 이전일 수 없습니다.',
    'Der geänderte Preis darf nicht vor heute gelten.',
    "Le nouveau prix ne peut prendre effet avant aujourd'hui.",
    'El precio actualizado no puede entrar en vigor antes de hoy.',
    'O preço atualizado não pode vigorar antes de hoje.'
  ],
  '更新信息签名无效，已停止更新。': [
    'Invalid update signature. The update was stopped.',
    '更新信息簽名無效，已停止更新。',
    '更新情報の署名が無効です。更新を停止しました。',
    '업데이트 서명이 올바르지 않습니다. 업데이트를 중지했습니다.',
    'Ungültige Update-Signatur. Update gestoppt.',
    'Signature de mise à jour invalide. Mise à jour arrêtée.',
    'Firma de actualización no válida. Actualización detenida.',
    'Assinatura de atualização inválida. Atualização interrompida.'
  ],
  '更新信息过大。': [
    'Update metadata is too large.',
    '更新信息過大。',
    '更新情報のサイズが大きすぎます。',
    '업데이트 정보가 너무 큽니다.',
    'Update-Metadaten sind zu groß.',
    'Les métadonnées de mise à jour sont trop volumineuses.',
    'Los metadatos de actualización son demasiado grandes.',
    'Os metadados de atualização são muito grandes.'
  ],
  '更新包大小校验失败，请重新下载。': [
    'Update size verification failed. Download again.',
    '更新包大小校驗失敗，請重新下載。',
    '更新パッケージのサイズ検証に失敗しました。再ダウンロードしてください。',
    '업데이트 크기 검증에 실패했습니다. 다시 다운로드하세요.',
    'Größenprüfung des Updates fehlgeschlagen. Erneut herunterladen.',
    'Échec de vérification de la taille. Téléchargez à nouveau.',
    'Error al verificar el tamaño. Descarga de nuevo.',
    'Falha na verificação do tamanho. Baixe novamente.'
  ],
  '更新包完整性校验失败，请重新下载。': [
    'Update integrity verification failed. Download again.',
    '更新包完整性校驗失敗，請重新下載。',
    '更新パッケージの整合性検証に失敗しました。再ダウンロードしてください。',
    '업데이트 무결성 검증에 실패했습니다. 다시 다운로드하세요.',
    'Integritätsprüfung des Updates fehlgeschlagen. Erneut herunterladen.',
    "Échec de vérification de l'intégrité. Téléchargez à nouveau.",
    'Error al verificar la integridad. Descarga de nuevo.',
    'Falha na verificação da integridade. Baixe novamente.'
  ],
  '更新包校验失败。': [
    'Update package verification failed.',
    '更新包校驗失敗。',
    '更新パッケージの検証に失敗しました。',
    '업데이트 패키지 검증에 실패했습니다.',
    'Prüfung des Updatepakets fehlgeschlagen.',
    'Échec de vérification du paquet de mise à jour.',
    'Error al verificar el paquete de actualización.',
    'Falha na verificação do pacote de atualização.'
  ],
  '更新器不可用。': [
    'The updater is unavailable.',
    '更新器不可用。',
    '更新プログラムを利用できません。',
    '업데이트 도구를 사용할 수 없습니다.',
    'Der Updater ist nicht verfügbar.',
    'Le programme de mise à jour est indisponible.',
    'El actualizador no está disponible.',
    'O atualizador não está disponível.'
  ],
  '更新暂时不可用，请检查网络后重试，或打开正式发布页。': [
    'Updates are temporarily unavailable. Check the network and retry, or open the stable-release page.',
    '更新暫時不可用，請檢查網絡後重試，或打開正式發佈頁。',
    '現在更新できません。接続を確認して再試行するか、正式リリースページを開いてください。',
    '현재 업데이트할 수 없습니다. 네트워크를 확인하고 다시 시도하거나 정식 릴리스 페이지를 여세요.',
    'Updates vorübergehend nicht verfügbar. Netzwerk prüfen und erneut versuchen oder die Release-Seite öffnen.',
    'Mise à jour temporairement indisponible. Vérifiez le réseau et réessayez ou ouvrez la page des versions stables.',
    'Actualización temporalmente no disponible. Revisa la red y reintenta o abre la página de versiones estables.',
    'Atualização temporariamente indisponível. Verifique a rede e tente novamente ou abra a página de versões estáveis.'
  ],
  '更新服务不可用。': [
    'The update service is unavailable.',
    '更新服務不可用。',
    '更新サービスを利用できません。',
    '업데이트 서비스를 사용할 수 없습니다.',
    'Der Updatedienst ist nicht verfügbar.',
    'Le service de mise à jour est indisponible.',
    'El servicio de actualización no está disponible.',
    'O serviço de atualização não está disponível.'
  ],
  '更新清单与签名不一致，校验失败。': [
    'The update manifest does not match its signature. Verification failed.',
    '更新清單與簽名不一致，校驗失敗。',
    '更新マニフェストと署名が一致しません。検証に失敗しました。',
    '업데이트 목록과 서명이 일치하지 않습니다. 검증에 실패했습니다.',
    'Update-Manifest und Signatur stimmen nicht überein. Prüfung fehlgeschlagen.',
    'Le manifeste ne correspond pas à sa signature. Vérification échouée.',
    'El manifiesto no coincide con la firma. Verificación fallida.',
    'O manifesto não corresponde à assinatura. Falha na verificação.'
  ],
  '更新清单校验失败，已停止下载。': [
    'Update manifest verification failed. Download stopped.',
    '更新清單校驗失敗，已停止下載。',
    '更新マニフェストの検証に失敗しました。ダウンロードを停止しました。',
    '업데이트 목록 검증에 실패했습니다. 다운로드를 중지했습니다.',
    'Prüfung des Update-Manifests fehlgeschlagen. Download gestoppt.',
    'Échec de vérification du manifeste. Téléchargement arrêté.',
    'Error al verificar el manifiesto. Descarga detenida.',
    'Falha na verificação do manifesto. Download interrompido.'
  ],
  月份无效: [
    'Invalid month',
    '月份無效',
    '月が無効です',
    '월이 올바르지 않습니다',
    'Ungültiger Monat',
    'Mois invalide',
    'Mes no válido',
    'Mês inválido'
  ],
  '服务不支持原子的并发写入。': [
    'The service does not support atomic concurrent writes.',
    '服務不支持原子的併發寫入。',
    'このサービスは原子的な同時書き込みに対応していません。',
    '서비스가 원자적 동시 쓰기를 지원하지 않습니다.',
    'Der Dienst unterstützt keine atomaren gleichzeitigen Schreibzugriffe.',
    'Le service ne prend pas en charge les écritures concurrentes atomiques.',
    'El servicio no admite escrituras simultáneas atómicas.',
    'O serviço não suporta gravações simultâneas atômicas.'
  ],
  '服务不支持安全的条件创建。': [
    'The service does not support safe conditional creation.',
    '服務不支持安全的條件創建。',
    'このサービスは安全な条件付き作成に対応していません。',
    '서비스가 안전한 조건부 생성을 지원하지 않습니다.',
    'Der Dienst unterstützt keine sichere bedingte Erstellung.',
    'Le service ne prend pas en charge la création conditionnelle sécurisée.',
    'El servicio no admite creación condicional segura.',
    'O serviço não suporta criação condicional segura.'
  ],
  '服务忽略版本条件，不能启用同步。': [
    'The service ignores version conditions. Sync cannot be enabled.',
    '服務忽略版本條件，不能啟用同步。',
    'サービスがバージョン条件を無視するため、同期を有効にできません。',
    '서비스가 버전 조건을 무시하므로 동기화를 활성화할 수 없습니다.',
    'Der Dienst ignoriert Versionsbedingungen. Synchronisation nicht aktivierbar.',
    "Le service ignore les conditions de version. Impossible d'activer la synchronisation.",
    'El servicio ignora las condiciones de versión. No se puede activar la sincronización.',
    'O serviço ignora as condições de versão. Não é possível ativar a sincronização.'
  ],
  '服务未提供强 ETag，无法安全同步。': [
    'The service provides no strong ETag. Safe sync is unavailable.',
    '服務未提供強 ETag，無法安全同步。',
    'サービスが強いETagを提供していないため、安全に同期できません。',
    '서비스가 강한 ETag를 제공하지 않아 안전하게 동기화할 수 없습니다.',
    'Der Dienst liefert keinen starken ETag. Sichere Synchronisation nicht möglich.',
    "Le service ne fournit pas d'ETag fort. Synchronisation sécurisée impossible.",
    'El servicio no proporciona un ETag fuerte. No se puede sincronizar de forma segura.',
    'O serviço não fornece ETag forte. Não é possível sincronizar com segurança.'
  ],
  '本地账本已变化，请重新预览。': [
    'The local ledger changed. Preview again.',
    '本地賬本已變化，請重新預覽。',
    'ローカル台帳が変更されました。再度プレビューしてください。',
    '로컬 장부가 변경되었습니다. 다시 미리 보세요.',
    'Das lokale Datenbuch wurde geändert. Vorschau erneut öffnen.',
    "Le registre local a changé. Relancez l'aperçu.",
    'El registro local cambió. Genera otra vista previa.',
    'O registro local mudou. Gere a prévia novamente.'
  ],
  '本机备份凭据不可用，请重新设置备份密码。': [
    'Local backup credentials are unavailable. Reset the backup password.',
    '本機備份憑據不可用，請重新設置備份密碼。',
    'この端末のバックアップ認証情報を利用できません。パスワードを再設定してください。',
    '이 기기의 백업 인증 정보를 사용할 수 없습니다. 백업 비밀번호를 다시 설정하세요.',
    'Lokale Backup-Zugangsdaten nicht verfügbar. Backup-Passwort neu setzen.',
    'Identifiants de sauvegarde locaux indisponibles. Redéfinissez le mot de passe.',
    'Las credenciales locales de copia no están disponibles. Restablece la contraseña.',
    'As credenciais locais de backup estão indisponíveis. Redefina a senha.'
  ],
  '检测到未完成的加密迁移，请先重启恢复。': [
    'An unfinished encryption migration was found. Restart to recover first.',
    '檢測到未完成的加密遷移，請先重啟恢復。',
    '暗号化の移行が未完了です。再起動して復旧してください。',
    '미완료된 암호화 마이그레이션이 있습니다. 먼저 다시 시작하여 복구하세요.',
    'Unvollständige Verschlüsselungsmigration erkannt. Zuerst zur Wiederherstellung neu starten.',
    "Migration de chiffrement inachevée détectée. Redémarrez d'abord pour récupérer.",
    'Se detectó una migración de cifrado incompleta. Reinicia primero para recuperar.',
    'Migração de criptografia incompleta detectada. Reinicie primeiro para recuperar.'
  ],
  '汇率响应过大。': [
    'The exchange-rate response is too large.',
    '匯率響應過大。',
    '為替レートの応答が大きすぎます。',
    '환율 응답이 너무 큽니다.',
    'Die Wechselkursantwort ist zu groß.',
    'La réponse des taux de change est trop volumineuse.',
    'La respuesta de tipos de cambio es demasiado grande.',
    'A resposta de cotações é muito grande.'
  ],
  '汇率数据不完整或日期不一致。': [
    'Exchange-rate data is incomplete or dates do not match.',
    '匯率數據不完整或日期不一致。',
    '為替データが不完全か、日付が一致しません。',
    '환율 데이터가 불완전하거나 날짜가 일치하지 않습니다.',
    'Wechselkursdaten unvollständig oder Datumsangaben widersprüchlich.',
    'Données de change incomplètes ou dates incohérentes.',
    'Datos de cambio incompletos o fechas inconsistentes.',
    'Dados de câmbio incompletos ou datas inconsistentes.'
  ],
  '汇率更新失败，正在使用本地缓存。': [
    'Rate update failed. Using the local cache.',
    '匯率更新失敗，正在使用本地緩存。',
    '為替レートの更新に失敗しました。ローカルキャッシュを使用します。',
    '환율 업데이트에 실패했습니다. 로컬 캐시를 사용합니다.',
    'Kursaktualisierung fehlgeschlagen. Lokaler Cache wird verwendet.',
    'Échec de mise à jour des taux. Utilisation du cache local.',
    'Error al actualizar los tipos de cambio. Se usa la caché local.',
    'Falha ao atualizar as cotações. Usando o cache local.'
  ],
  '汇率服务暂不可用。': [
    'The exchange-rate service is temporarily unavailable.',
    '匯率服務暫不可用。',
    '為替レートサービスは現在利用できません。',
    '환율 서비스를 일시적으로 사용할 수 없습니다.',
    'Der Wechselkursdienst ist vorübergehend nicht verfügbar.',
    'Le service de change est temporairement indisponible.',
    'El servicio de tipos de cambio no está disponible temporalmente.',
    'O serviço de câmbio está temporariamente indisponível.'
  ],
  '没有找到可更新账单，请保留账单 ID 或关联相同应扣日期。': [
    'No bill to update was found. Keep its ID or link the same due date.',
    '沒有找到可更新賬單，請保留賬單 ID 或關聯相同應扣日期。',
    '更新対象の請求が見つかりません。請求IDを保持するか、同じ請求予定日に関連付けてください。',
    '업데이트할 청구서를 찾지 못했습니다. 청구서 ID를 유지하거나 같은 결제 예정일에 연결하세요.',
    'Keine Rechnung zum Aktualisieren gefunden. ID beibehalten oder dasselbe Fälligkeitsdatum zuordnen.',
    'Aucune facture à modifier. Conservez son ID ou associez la même échéance.',
    'No se encontró una factura para actualizar. Conserva su ID o vincula la misma fecha de vencimiento.',
    'Nenhuma fatura encontrada para atualizar. Mantenha o ID ou vincule a mesma data de vencimento.'
  ],
  '申请和确认日期不能晚于今天。': [
    'Request and confirmation dates cannot be after today.',
    '申請和確認日期不能晚於今天。',
    '申請日と確認日は今日以前にしてください。',
    '신청일과 확인일은 오늘 이후일 수 없습니다.',
    'Antrags- und Bestätigungsdatum dürfen nicht nach heute liegen.',
    'Les dates de demande et de confirmation ne peuvent être futures.',
    'Las fechas de solicitud y confirmación no pueden ser posteriores a hoy.',
    'As datas de solicitação e confirmação não podem ser posteriores a hoje.'
  ],
  '确认日期不能早于申请日期。': [
    'Confirmation cannot be before the request date.',
    '確認日期不能早於申請日期。',
    '確認日は申請日より前にできません。',
    '확인일은 신청일 이전일 수 없습니다.',
    'Die Bestätigung darf nicht vor dem Antrag liegen.',
    'La confirmation ne peut précéder la demande.',
    'La confirmación no puede ser anterior a la solicitud.',
    'A confirmação não pode ser anterior à solicitação.'
  ],
  '系统凭据不可用。': [
    'System credentials are unavailable.',
    '系統憑據不可用。',
    'システム認証情報を利用できません。',
    '시스템 인증 정보를 사용할 수 없습니다.',
    'Systemzugangsdaten nicht verfügbar.',
    'Identifiants système indisponibles.',
    'Las credenciales del sistema no están disponibles.',
    'As credenciais do sistema estão indisponíveis.'
  ],
  '系统凭据保护不可用。': [
    'System credential protection is unavailable.',
    '系統憑據保護不可用。',
    'システムの認証情報保護を利用できません。',
    '시스템 인증 정보 보호를 사용할 수 없습니다.',
    'Systemschutz für Zugangsdaten nicht verfügbar.',
    'Protection système des identifiants indisponible.',
    'La protección de credenciales del sistema no está disponible.',
    'A proteção de credenciais do sistema está indisponível.'
  ],
  '系统凭据保护不可用，无法启用自动加密备份。': [
    'System credential protection is unavailable. Automatic encrypted backups cannot be enabled.',
    '系統憑據保護不可用，無法啟用自動加密備份。',
    'システムの認証情報保護を利用できないため、自動暗号化バックアップを有効にできません。',
    '시스템 인증 정보 보호를 사용할 수 없어 자동 암호화 백업을 활성화할 수 없습니다.',
    'Systemschutz für Zugangsdaten nicht verfügbar. Automatische verschlüsselte Backups nicht aktivierbar.',
    "Protection système des identifiants indisponible. Impossible d'activer les sauvegardes chiffrées automatiques.",
    'La protección del sistema no está disponible. No se pueden activar copias cifradas automáticas.',
    'A proteção de credenciais está indisponível. Não é possível ativar backups criptografados automáticos.'
  ],
  '系统凭据验证失败。': [
    'System credential verification failed.',
    '系統憑據驗證失敗。',
    'システム認証情報の検証に失敗しました。',
    '시스템 인증 정보 검증에 실패했습니다.',
    'Prüfung der Systemzugangsdaten fehlgeschlagen.',
    'Échec de vérification des identifiants système.',
    'Error al verificar las credenciales del sistema.',
    'Falha ao verificar as credenciais do sistema.'
  ],
  缺少初始价格: [
    'Initial price is missing',
    '缺少初始價格',
    '初期価格がありません',
    '초기 가격이 없습니다',
    'Anfangspreis fehlt',
    'Prix initial manquant',
    'Falta el precio inicial',
    'Preço inicial ausente'
  ],
  '自动归档需要确认停止续费并填写权益结束日期。': [
    'Automatic archiving requires confirmed cancellation and an access end date.',
    '自動歸檔需要確認停止續費並填寫權益結束日期。',
    '自動アーカイブには更新停止の確認と利用終了日が必要です。',
    '자동 보관하려면 갱신 중단을 확인하고 이용 종료일을 입력해야 합니다.',
    'Automatische Archivierung erfordert bestätigte Kündigung und ein Zugriffs-Enddatum.',
    "L'archivage automatique exige l'arrêt confirmé du renouvellement et une date de fin d'accès.",
    'El archivo automático requiere confirmar el fin de la renovación y una fecha de fin de acceso.',
    'O arquivamento automático exige cancelamento confirmado e data de fim do acesso.'
  ],
  '自动续费 / 手动补录须为 true 或 false。': [
    'Automatic renewal / manual entry must be true or false.',
    '自動續費 / 手動補錄須為 true 或 false。',
    '自動更新と手動記録はtrueまたはfalseにしてください。',
    '자동 갱신 / 수동 입력은 true 또는 false여야 합니다.',
    'Automatische Verlängerung / manueller Eintrag muss true oder false sein.',
    'Renouvellement automatique / saisie manuelle doit valoir true ou false.',
    'Renovación automática / entrada manual debe ser true o false.',
    'Renovação automática / entrada manual deve ser true ou false.'
  ],
  '行处理选项重复。': [
    'Duplicate row-processing options.',
    '行處理選項重複。',
    '行処理の選択が重複しています。',
    '행 처리 옵션이 중복되었습니다.',
    'Doppelte Zeilenverarbeitungsoptionen.',
    'Options de traitement de ligne en double.',
    'Opciones de procesamiento de fila duplicadas.',
    'Opções de processamento de linha duplicadas.'
  ],
  行数据无效: [
    'Invalid row data',
    '行數據無效',
    '行のデータが無効です',
    '행 데이터가 올바르지 않습니다',
    'Ungültige Zeilendaten',
    'Données de ligne invalides',
    'Datos de fila no válidos',
    'Dados da linha inválidos'
  ],
  '补录账单和支付日期不能晚于今天。': [
    'Historical bill and payment dates cannot be after today.',
    '補錄賬單和支付日期不能晚於今天。',
    '過去の請求と支払日は今日以前にしてください。',
    '과거 청구서와 결제 날짜는 오늘 이후일 수 없습니다.',
    'Nachgetragene Rechnungs- und Zahlungsdaten dürfen nicht nach heute liegen.',
    'Les dates des factures ajoutées et paiements ne peuvent être futures.',
    'Las fechas de facturas históricas y pagos no pueden ser posteriores a hoy.',
    'Datas de faturas históricas e pagamentos não podem ser posteriores a hoje.'
  ],
  '订阅 ID 无效，请在行设置中选择订阅。': [
    'Invalid subscription ID. Choose a subscription in row settings.',
    '訂閱 ID 無效，請在行設置中選擇訂閱。',
    'サブスクリプションIDが無効です。行の設定で選択してください。',
    '구독 ID가 올바르지 않습니다. 행 설정에서 구독을 선택하세요.',
    'Ungültige Abonnement-ID. Abonnement in den Zeileneinstellungen auswählen.',
    "ID d'abonnement invalide. Sélectionnez un abonnement dans les options de ligne.",
    'ID de suscripción no válido. Elige una en la configuración de fila.',
    'ID de assinatura inválido. Selecione uma nas configurações da linha.'
  ],
  '订阅 ID 须为有效 UUID，或清空以新增。': [
    'Subscription ID must be a valid UUID; leave it blank to add a new item.',
    '訂閱 ID 須為有效 UUID，或清空以新增。',
    'サブスクリプションIDは有効なUUIDにしてください。新規追加する場合は空欄にしてください。',
    '구독 ID는 올바른 UUID여야 합니다. 새로 추가하려면 비워 두세요.',
    'Die Abonnement-ID muss eine gültige UUID sein; für einen neuen Eintrag leer lassen.',
    "L'ID d'abonnement doit être un UUID valide ; laissez-le vide pour créer.",
    'El ID debe ser un UUID válido; déjalo vacío para añadir una suscripción.',
    'O ID deve ser um UUID válido; deixe vazio para adicionar uma assinatura.'
  ],
  '订阅不存在。': [
    'The subscription does not exist.',
    '訂閱不存在。',
    'サブスクリプションがありません。',
    '구독이 없습니다.',
    'Das Abonnement existiert nicht.',
    "L'abonnement n'existe pas.",
    'La suscripción no existe.',
    'A assinatura não existe.'
  ],
  '订阅不存在，请刷新后重试。': [
    'The subscription does not exist. Refresh and retry.',
    '訂閱不存在，請刷新後重試。',
    'サブスクリプションがありません。更新して再試行してください。',
    '구독이 없습니다. 새로 고침 후 다시 시도하세요.',
    'Das Abonnement existiert nicht. Aktualisieren und erneut versuchen.',
    "L'abonnement n'existe pas. Actualisez et réessayez.",
    'La suscripción no existe. Actualiza y reintenta.',
    'A assinatura não existe. Atualize e tente novamente.'
  ],
  '该日期已有账单，请编辑或确认现有账单，避免重复计费。': [
    'A bill already exists for this date. Edit or confirm it to avoid duplicate charges.',
    '該日期已有賬單，請編輯或確認現有賬單，避免重複計費。',
    'この日付の請求は既にあります。重複を避けるため既存の請求を編集または確認してください。',
    '해당 날짜에 청구서가 있습니다. 중복을 피하려면 기존 청구서를 수정하거나 확인하세요.',
    'Für dieses Datum besteht eine Rechnung. Diese bearbeiten oder bestätigen, um Doppelzählung zu vermeiden.',
    'Une facture existe à cette date. Modifiez-la ou confirmez-la pour éviter un doublon.',
    'Ya hay una factura para esta fecha. Edítala o confírmala para evitar duplicados.',
    'Já existe uma fatura nesta data. Edite ou confirme para evitar duplicação.'
  ],
  '请修正或排除全部错误行后再导入。': [
    'Correct or exclude every invalid row before importing.',
    '請修正或排除全部錯誤行後再導入。',
    'エラーのある行をすべて修正または除外してからインポートしてください。',
    '가져오기 전에 오류가 있는 모든 행을 수정하거나 제외하세요.',
    'Vor dem Import alle fehlerhaften Zeilen korrigieren oder ausschließen.',
    "Corrigez ou excluez toutes les lignes invalides avant l'importation.",
    'Corrige o excluye todas las filas con errores antes de importar.',
    'Corrija ou exclua todas as linhas com erro antes de importar.'
  ],
  '请先完成同步并处理冲突，再重建同步空间。': [
    'Finish syncing and resolve conflicts before rebuilding the sync space.',
    '請先完成同步並處理衝突，再重建同步空間。',
    '同期を完了して競合を解決してから同期スペースを再構築してください。',
    '동기화를 완료하고 충돌을 해결한 후 동기화 공간을 재구축하세요.',
    'Synchronisation abschließen und Konflikte lösen, bevor der Bereich neu aufgebaut wird.',
    "Terminez la synchronisation et résolvez les conflits avant de recréer l'espace.",
    'Completa la sincronización y resuelve los conflictos antes de reconstruir el espacio.',
    'Conclua a sincronização e resolva os conflitos antes de reconstruir o espaço.'
  ],
  '请先开启加密并解锁。': [
    'Enable encryption and unlock first.',
    '請先開啟加密並解鎖。',
    'まず暗号化を有効にしてロックを解除してください。',
    '먼저 암호화를 활성화하고 잠금을 해제하세요.',
    'Zuerst Verschlüsselung aktivieren und entsperren.',
    "Activez d'abord le chiffrement et déverrouillez.",
    'Activa primero el cifrado y desbloquea.',
    'Ative a criptografia e desbloqueie primeiro.'
  ],
  '请先开启本地加密。': [
    'Enable local encryption first.',
    '請先開啟本地加密。',
    'まずローカル暗号化を有効にしてください。',
    '먼저 로컬 암호화를 활성화하세요.',
    'Zuerst lokale Verschlüsselung aktivieren.',
    "Activez d'abord le chiffrement local.",
    'Activa primero el cifrado local.',
    'Ative primeiro a criptografia local.'
  ],
  '请先断开当前连接，再加入其他同步空间。': [
    'Disconnect first before joining another sync space.',
    '請先斷開當前連接，再加入其他同步空間。',
    '別の同期スペースに参加する前に現在の接続を解除してください。',
    '다른 동기화 공간에 참여하려면 먼저 현재 연결을 해제하세요.',
    'Vor dem Beitritt zu einem anderen Bereich die aktuelle Verbindung trennen.',
    'Déconnectez-vous avant de rejoindre un autre espace de synchronisation.',
    'Desconecta antes de unirte a otro espacio de sincronización.',
    'Desconecte antes de entrar em outro espaço de sincronização.'
  ],
  '请先连接并等待同步完成。': [
    'Connect and wait for sync to finish first.',
    '請先連接並等待同步完成。',
    'まず接続し、同期の完了を待ってください。',
    '먼저 연결하고 동기화가 완료될 때까지 기다리세요.',
    'Zuerst verbinden und das Ende der Synchronisation abwarten.',
    'Connectez-vous et attendez la fin de la synchronisation.',
    'Conecta y espera a que finalice la sincronización.',
    'Conecte e aguarde a conclusão da sincronização.'
  ],
  请填写有效的支付信息: [
    'Enter valid payment details',
    '請填寫有效的支付信息',
    '有効な支払情報を入力してください',
    '올바른 결제 정보를 입력하세요',
    'Gültige Zahlungsdaten eingeben',
    'Saisissez des informations de paiement valides',
    'Introduce datos de pago válidos',
    'Informe dados de pagamento válidos'
  ],
  '请选择普通备份文件。': [
    'Choose a regular backup file.',
    '請選擇普通備份文件。',
    '通常のバックアップファイルを選んでください。',
    '일반 백업 파일을 선택하세요.',
    'Eine reguläre Backup-Datei auswählen.',
    'Choisissez un fichier de sauvegarde ordinaire.',
    'Elige un archivo de copia normal.',
    'Escolha um arquivo de backup regular.'
  ],
  '请选择需要更新的已有订阅。': [
    'Choose the existing subscription to update.',
    '請選擇需要更新的已有訂閱。',
    '更新する既存のサブスクリプションを選んでください。',
    '업데이트할 기존 구독을 선택하세요.',
    'Vorhandenes Abonnement zum Aktualisieren auswählen.',
    "Choisissez l'abonnement existant à modifier.",
    'Elige la suscripción existente que quieres actualizar.',
    'Escolha a assinatura existente que deseja atualizar.'
  ],
  '请通过修改密码启用记住解锁信息。': [
    'Change the password to enable remembered unlock information.',
    '請通過修改密碼啟用記住解鎖信息。',
    '解除情報を記憶するにはパスワードを変更してください。',
    '잠금 해제 정보 기억을 활성화하려면 비밀번호를 변경하세요.',
    'Zum Merken der Entsperrdaten das Passwort ändern.',
    'Modifiez le mot de passe pour activer la mémorisation du déverrouillage.',
    'Cambia la contraseña para activar el recuerdo del desbloqueo.',
    'Altere a senha para ativar a memorização do desbloqueio.'
  ],
  '请配置当前或历史月份，后续月份会自动沿用。': [
    'Configure the current or a past month. Later months inherit it automatically.',
    '請配置當前或歷史月份，後續月份會自動沿用。',
    '今月または過去の月を設定してください。以降の月には自動で引き継がれます。',
    '현재 또는 과거 월을 설정하세요. 이후 월에는 자동으로 적용됩니다.',
    'Aktuellen oder vergangenen Monat konfigurieren. Folgemonate übernehmen die Einstellung.',
    'Configurez le mois actuel ou passé. Les mois suivants héritent automatiquement du réglage.',
    'Configura el mes actual o uno anterior. Los siguientes lo heredarán automáticamente.',
    'Configure o mês atual ou passado. Os seguintes herdarão automaticamente.'
  ],
  '请重新选择 CSV 文件。': [
    'Select the CSV file again.',
    '請重新選擇 CSV 文件。',
    'CSVファイルを再選択してください。',
    'CSV 파일을 다시 선택하세요.',
    'CSV-Datei erneut auswählen.',
    'Sélectionnez à nouveau le fichier CSV.',
    'Vuelve a seleccionar el archivo CSV.',
    'Selecione o arquivo CSV novamente.'
  ],
  '账单 ID 须为有效 UUID，或清空以新增。': [
    'Bill ID must be a valid UUID; leave it blank to add a new bill.',
    '賬單 ID 須為有效 UUID，或清空以新增。',
    '請求IDは有効なUUIDにしてください。新規追加する場合は空欄にしてください。',
    '청구서 ID는 올바른 UUID여야 합니다. 새로 추가하려면 비워 두세요.',
    'Die Rechnungs-ID muss eine gültige UUID sein; für eine neue Rechnung leer lassen.',
    "L'ID de facture doit être un UUID valide ; laissez-le vide pour créer.",
    'El ID de factura debe ser un UUID válido; déjalo vacío para añadir una.',
    'O ID da fatura deve ser um UUID válido; deixe vazio para adicionar uma.'
  ],
  '账单不存在。': [
    'The bill does not exist.',
    '賬單不存在。',
    '請求がありません。',
    '청구서가 없습니다.',
    'Die Rechnung existiert nicht.',
    "La facture n'existe pas.",
    'La factura no existe.',
    'A fatura não existe.'
  ],
  '账单已发生变化，请刷新后重试。': [
    'The bill changed. Refresh and retry.',
    '賬單已發生變化，請刷新後重試。',
    '請求が変更されました。更新して再試行してください。',
    '청구서가 변경되었습니다. 새로 고침 후 다시 시도하세요.',
    'Die Rechnung wurde geändert. Aktualisieren und erneut versuchen.',
    'La facture a changé. Actualisez et réessayez.',
    'La factura cambió. Actualiza y reintenta.',
    'A fatura mudou. Atualize e tente novamente.'
  ],
  账单或价格缺少所属订阅: [
    'A bill or price has no associated subscription',
    '賬單或價格缺少所屬訂閱',
    '請求または価格に対応するサブスクリプションがありません',
    '청구서 또는 가격에 연결된 구독이 없습니다',
    'Rechnung oder Preis ohne zugehöriges Abonnement',
    "Une facture ou un prix n'a pas d'abonnement associé",
    'Una factura o precio no tiene suscripción asociada',
    'Uma fatura ou preço não tem assinatura associada'
  ],
  账单状态与支付信息不一致: [
    'Bill status does not match payment details',
    '賬單狀態與支付信息不一致',
    '請求状態と支払情報が一致しません',
    '청구서 상태와 결제 정보가 일치하지 않습니다',
    'Rechnungsstatus passt nicht zu den Zahlungsdaten',
    "L'état de la facture ne correspond pas au paiement",
    'El estado de la factura no coincide con los datos de pago',
    'O estado da fatura não corresponde aos dados de pagamento'
  ],
  '账单状态须为 paid、pending 或 skipped。': [
    'Bill status must be paid, pending, or skipped.',
    '賬單狀態須為 paid、pending 或 skipped。',
    '請求状態はpaid、pending、skippedのいずれかにしてください。',
    '청구서 상태는 paid, pending 또는 skipped여야 합니다.',
    'Rechnungsstatus muss paid, pending oder skipped sein.',
    "L'état doit être paid, pending ou skipped.",
    'El estado debe ser paid, pending o skipped.',
    'O estado deve ser paid, pending ou skipped.'
  ],
  账单跟踪日期无效: [
    'Invalid billing tracking date',
    '賬單跟蹤日期無效',
    '請求追跡日が無効です',
    '청구 추적 날짜가 올바르지 않습니다',
    'Ungültiges Datum der Rechnungsverfolgung',
    'Date de suivi de facturation invalide',
    'Fecha de seguimiento de facturación no válida',
    'Data de acompanhamento de cobrança inválida'
  ],
  账单跟踪记录不完整: [
    'Billing tracking records are incomplete',
    '賬單跟蹤記錄不完整',
    '請求追跡記録が不完全です',
    '청구 추적 기록이 불완전합니다',
    'Rechnungsverfolgungsdaten sind unvollständig',
    'Suivi de facturation incomplet',
    'Registros de seguimiento de facturación incompletos',
    'Registros de acompanhamento de cobrança incompletos'
  ],
  '账本已发生变化，请重新预览后导入。': [
    'The ledger changed. Preview again before importing.',
    '賬本已發生變化，請重新預覽後導入。',
    '台帳が変更されました。再度プレビューしてからインポートしてください。',
    '장부가 변경되었습니다. 다시 미리 본 후 가져오세요.',
    'Das Datenbuch wurde geändert. Vor dem Import erneut prüfen.',
    "Le registre a changé. Relancez l'aperçu avant d'importer.",
    'El registro cambió. Genera otra vista previa antes de importar.',
    'O registro mudou. Gere a prévia novamente antes de importar.'
  ],
  '账本已发生变化，请重新预览后恢复。': [
    'The ledger changed. Preview again before restoring.',
    '賬本已發生變化，請重新預覽後恢復。',
    '台帳が変更されました。再度プレビューしてから復元してください。',
    '장부가 변경되었습니다. 다시 미리 본 후 복원하세요.',
    'Das Datenbuch wurde geändert. Vor der Wiederherstellung erneut prüfen.',
    "Le registre a changé. Relancez l'aperçu avant de restaurer.",
    'El registro cambió. Genera otra vista previa antes de restaurar.',
    'O registro mudou. Gere a prévia novamente antes de restaurar.'
  ],
  '账本已变化，请刷新冲突后重试。': [
    'The ledger changed. Refresh conflicts and retry.',
    '賬本已變化，請刷新衝突後重試。',
    '台帳が変更されました。競合を更新して再試行してください。',
    '장부가 변경되었습니다. 충돌을 새로 고친 후 다시 시도하세요.',
    'Das Datenbuch wurde geändert. Konflikte aktualisieren und erneut versuchen.',
    'Le registre a changé. Actualisez les conflits et réessayez.',
    'El registro cambió. Actualiza los conflictos y reintenta.',
    'O registro mudou. Atualize os conflitos e tente novamente.'
  ],
  '账本无法正常打开，可能是数据库损坏或升级未完成。可以重试，或从已验证的升级前副本恢复。': [
    'The ledger cannot be opened. The database may be damaged or its upgrade unfinished. Retry or restore a verified pre-upgrade copy.',
    '賬本無法正常打開，可能是數據庫損壞或升級未完成。可以重試，或從已驗證的升級前副本恢復。',
    '台帳を開けません。データベースの破損または更新未完了の可能性があります。再試行するか、検証済みの更新前コピーから復元してください。',
    '장부를 열 수 없습니다. 데이터베이스가 손상되었거나 업그레이드가 미완료되었을 수 있습니다. 다시 시도하거나 검증된 업그레이드 전 사본에서 복원하세요.',
    'Das Datenbuch lässt sich nicht öffnen. Datenbank möglicherweise beschädigt oder Upgrade unvollständig. Erneut versuchen oder eine geprüfte Kopie vor dem Upgrade wiederherstellen.',
    "Impossible d'ouvrir le registre. La base peut être endommagée ou sa mise à niveau inachevée. Réessayez ou restaurez une copie vérifiée antérieure à la mise à niveau.",
    'No se puede abrir el registro. La base puede estar dañada o la actualización incompleta. Reintenta o restaura una copia verificada anterior a la actualización.',
    'Não foi possível abrir o registro. O banco pode estar danificado ou a atualização incompleta. Tente novamente ou restaure uma cópia verificada anterior à atualização.'
  ],
  '账本正忙，请稍后重试。': [
    'The ledger is busy. Retry shortly.',
    '賬本正忙，請稍後重試。',
    '台帳を処理中です。しばらくしてから再試行してください。',
    '장부가 사용 중입니다. 잠시 후 다시 시도하세요.',
    'Das Datenbuch ist beschäftigt. Gleich erneut versuchen.',
    'Le registre est occupé. Réessayez dans un instant.',
    'El registro está ocupado. Reintenta en breve.',
    'O registro está ocupado. Tente novamente em instantes.'
  ],
  '账本正忙，请等待当前操作完成。': [
    'The ledger is busy. Wait for the current operation to finish.',
    '賬本正忙，請等待當前操作完成。',
    '台帳を処理中です。現在の操作が完了するまでお待ちください。',
    '장부가 사용 중입니다. 현재 작업이 끝날 때까지 기다리세요.',
    'Das Datenbuch ist beschäftigt. Das Ende des aktuellen Vorgangs abwarten.',
    "Le registre est occupé. Attendez la fin de l'opération actuelle.",
    'El registro está ocupado. Espera a que termine la operación actual.',
    'O registro está ocupado. Aguarde a conclusão da operação atual.'
  ],
  '账本正忙，请等待当前操作完成后重试。': [
    'The ledger is busy. Wait for the current operation, then retry.',
    '賬本正忙，請等待當前操作完成後重試。',
    '台帳を処理中です。現在の操作が完了してから再試行してください。',
    '장부가 사용 중입니다. 현재 작업이 끝난 후 다시 시도하세요.',
    'Das Datenbuch ist beschäftigt. Aktuellen Vorgang abwarten, dann erneut versuchen.',
    "Le registre est occupé. Attendez la fin de l'opération, puis réessayez.",
    'El registro está ocupado. Espera a que termine la operación y reintenta.',
    'O registro está ocupado. Aguarde o fim da operação e tente novamente.'
  ],
  '账本超过 50 MB，请减少图标大小后重试。': [
    'The ledger exceeds 50 MB. Reduce icon sizes and retry.',
    '賬本超過 50 MB，請減少圖標大小後重試。',
    '台帳が50 MBを超えています。アイコンを小さくして再試行してください。',
    '장부가 50 MB를 초과합니다. 아이콘 크기를 줄이고 다시 시도하세요.',
    'Das Datenbuch überschreitet 50 MB. Symbole verkleinern und erneut versuchen.',
    'Le registre dépasse 50 MB. Réduisez les icônes et réessayez.',
    'El registro supera 50 MB. Reduce los iconos y reintenta.',
    'O registro excede 50 MB. Reduza os ícones e tente novamente.'
  ],
  '账本超过同步大小限制。': [
    'The ledger exceeds the sync size limit.',
    '賬本超過同步大小限制。',
    '台帳が同期サイズ上限を超えています。',
    '장부가 동기화 크기 제한을 초과합니다.',
    'Das Datenbuch überschreitet das Synchronisationslimit.',
    'Le registre dépasse la taille limite de synchronisation.',
    'El registro supera el límite de tamaño de sincronización.',
    'O registro excede o limite de tamanho da sincronização.'
  ],
  '迁移关联文件无效。': [
    'Invalid migration companion file.',
    '遷移關聯文件無效。',
    '移行の関連ファイルが無効です。',
    '마이그레이션 관련 파일이 올바르지 않습니다.',
    'Ungültige Migrations-Begleitdatei.',
    'Fichier associé à la migration invalide.',
    'Archivo asociado a la migración no válido.',
    'Arquivo associado à migração inválido.'
  ],
  '迁移源文件无法验证，请保留现有文件并从备份恢复。': [
    'Cannot verify the migration source. Keep existing files and restore a backup.',
    '遷移源文件無法驗證，請保留現有文件並從備份恢復。',
    '移行元ファイルを検証できません。既存ファイルを保持し、バックアップから復元してください。',
    '마이그레이션 원본을 검증할 수 없습니다. 기존 파일을 유지하고 백업에서 복원하세요.',
    'Migrationsquelle nicht prüfbar. Bestehende Dateien behalten und Backup wiederherstellen.',
    'Impossible de vérifier la source de migration. Conservez les fichiers et restaurez une sauvegarde.',
    'No se puede verificar el origen de migración. Conserva los archivos y restaura una copia.',
    'Não foi possível verificar a origem da migração. Mantenha os arquivos e restaure um backup.'
  ],
  '远端账本可能回退，已暂停应用该版本。请保留本地账本并检查存储历史。': [
    'The remote ledger may have rolled back. Applying it is paused. Keep the local ledger and inspect storage history.',
    '遠端賬本可能回退，已暫停應用該版本。請保留本地賬本並檢查存儲歷史。',
    'リモート台帳が巻き戻された可能性があるため、適用を停止しました。ローカル台帳を保持し、ストレージ履歴を確認してください。',
    '원격 장부가 이전 상태로 되돌아갔을 수 있어 적용을 일시 중지했습니다. 로컬 장부를 유지하고 저장소 기록을 확인하세요.',
    'Das entfernte Datenbuch wurde möglicherweise zurückgesetzt. Anwendung pausiert. Lokale Daten behalten und Speicherverlauf prüfen.',
    "Le registre distant a peut-être été restauré en arrière. Son application est suspendue. Gardez le registre local et vérifiez l'historique du stockage.",
    'El registro remoto puede haber retrocedido. Se pausó su aplicación. Conserva el registro local y revisa el historial de almacenamiento.',
    'O registro remoto pode ter regredido. A aplicação foi pausada. Mantenha o registro local e verifique o histórico do armazenamento.'
  ],
  '远端账本已移除，请重新连接后确认。': [
    'The remote ledger was removed. Reconnect and confirm.',
    '遠端賬本已移除，請重新連接後確認。',
    'リモート台帳が削除されました。再接続して確認してください。',
    '원격 장부가 제거되었습니다. 다시 연결한 후 확인하세요.',
    'Das entfernte Datenbuch wurde entfernt. Erneut verbinden und bestätigen.',
    'Le registre distant a été supprimé. Reconnectez-vous et confirmez.',
    'Se eliminó el registro remoto. Reconecta y confirma.',
    'O registro remoto foi removido. Reconecte e confirme.'
  ],
  '远端账本超过大小限制。': [
    'The remote ledger exceeds the size limit.',
    '遠端賬本超過大小限制。',
    'リモート台帳がサイズ上限を超えています。',
    '원격 장부가 크기 제한을 초과합니다.',
    'Das entfernte Datenbuch überschreitet das Größenlimit.',
    'Le registre distant dépasse la taille limite.',
    'El registro remoto supera el límite de tamaño.',
    'O registro remoto excede o limite de tamanho.'
  ],
  '远端账本身份已改变，请通过连接向导重新确认。': [
    'The remote ledger identity changed. Confirm it again in the connection wizard.',
    '遠端賬本身份已改變，請通過連接嚮導重新確認。',
    'リモート台帳の識別情報が変わりました。接続ウィザードで再確認してください。',
    '원격 장부의 식별 정보가 변경되었습니다. 연결 마법사에서 다시 확인하세요.',
    'Identität des entfernten Datenbuchs geändert. Im Verbindungsassistenten erneut bestätigen.',
    "L'identité du registre distant a changé. Confirmez-la dans l'assistant de connexion.",
    'Cambió la identidad del registro remoto. Confírmala en el asistente de conexión.',
    'A identidade do registro remoto mudou. Confirme novamente no assistente de conexão.'
  ],
  '连接预览已过期，请重新测试。': [
    'The connection preview expired. Test again.',
    '連接預覽已過期，請重新測試。',
    '接続プレビューが期限切れです。再テストしてください。',
    '연결 미리보기가 만료되었습니다. 다시 테스트하세요.',
    'Verbindungsvorschau abgelaufen. Erneut testen.',
    "L'aperçu de connexion a expiré. Testez à nouveau.",
    'La vista previa de conexión caducó. Repite la prueba.',
    'A prévia de conexão expirou. Teste novamente.'
  ],
  预算提醒重复: [
    'Duplicate budget reminder',
    '預算提醒重複',
    '予算通知が重複しています',
    '예산 알림이 중복되었습니다',
    'Doppelte Budgeterinnerung',
    'Rappel de budget en double',
    'Aviso de presupuesto duplicado',
    'Alerta de orçamento duplicado'
  ],
  预算月份重复: [
    'Duplicate budget month',
    '預算月份重複',
    '予算の月が重複しています',
    '예산 월이 중복되었습니다',
    'Doppelter Budgetmonat',
    'Mois de budget en double',
    'Mes de presupuesto duplicado',
    'Mês de orçamento duplicado'
  ],
  'CSV 引号后存在多余字符。': [
    'Unexpected characters after a CSV quote.',
    'CSV 引號後存在多餘字符。',
    'CSVの閉じ引用符の後に余分な文字があります。',
    'CSV 닫는 따옴표 뒤에 불필요한 문자가 있습니다.',
    'Unerwartete Zeichen nach einem CSV-Anführungszeichen.',
    'Caractères inattendus après un guillemet CSV.',
    'Hay caracteres inesperados tras una comilla CSV.',
    'Há caracteres inesperados após uma aspa CSV.'
  ],
  'CSV 引号未闭合。': [
    'Unclosed CSV quote.',
    'CSV 引號未閉合。',
    'CSVの引用符が閉じられていません。',
    'CSV 따옴표가 닫히지 않았습니다.',
    'Nicht geschlossenes CSV-Anführungszeichen.',
    'Guillemet CSV non fermé.',
    'Comilla CSV sin cerrar.',
    'Aspas CSV não fechadas.'
  ],
  'CSV 最多支持 100 列。': [
    'CSV supports at most 100 columns.',
    'CSV 最多支持 100 列。',
    'CSVは100列まで対応しています。',
    'CSV는 최대 100열을 지원합니다.',
    'CSV unterstützt höchstens 100 Spalten.',
    'Le CSV accepte au maximum 100 colonnes.',
    'El CSV admite hasta 100 columnas.',
    'O CSV suporta até 100 colunas.'
  ],
  '仅在启动恢复窗口中执行此操作。': [
    'Use this action only in the startup recovery window.',
    '僅在啟動恢復窗口中執行此操作。',
    'この操作は起動時の復元ウィンドウでのみ実行してください。',
    '이 작업은 시작 복구 창에서만 실행하세요.',
    'Diese Aktion nur im Wiederherstellungsfenster beim Start ausführen.',
    'Effectuez cette action uniquement dans la fenêtre de récupération au démarrage.',
    'Usa esta acción solo en la ventana de recuperación al iniciar.',
    'Use esta ação apenas na janela de recuperação ao iniciar.'
  ],
  '仅支持不含登录凭据的 HTTP / HTTPS 网页。': [
    'Only HTTP / HTTPS pages without embedded credentials are supported.',
    '僅支持不含登錄憑據的 HTTP / HTTPS 網頁。',
    'ログイン情報を含まないHTTP / HTTPSページのみ対応しています。',
    '로그인 정보가 포함되지 않은 HTTP / HTTPS 페이지만 지원됩니다.',
    'Nur HTTP-/HTTPS-Seiten ohne eingebettete Zugangsdaten werden unterstützt.',
    'Seules les pages HTTP / HTTPS sans identifiants intégrés sont acceptées.',
    'Solo se admiten páginas HTTP / HTTPS sin credenciales integradas.',
    'Somente páginas HTTP / HTTPS sem credenciais incorporadas são aceitas.'
  ],
  '其他设备已提交修改，正在重新合并。': [
    'Another device submitted changes. Merging again.',
    '其他設備已提交修改，正在重新合併。',
    '別のデバイスから変更が送信されました。再度マージしています。',
    '다른 기기에서 변경 사항을 전송했습니다. 다시 병합하는 중입니다.',
    'Ein anderes Gerät hat Änderungen übertragen. Erneutes Zusammenführen.',
    'Un autre appareil a envoyé des modifications. Nouvelle fusion en cours.',
    'Otro dispositivo envió cambios. Se están fusionando de nuevo.',
    'Outro dispositivo enviou alterações. Mesclando novamente.'
  ],
  '其他设备正在修改，请稍后再同步。': [
    'Another device is editing. Sync again shortly.',
    '其他設備正在修改，請稍後再同步。',
    '別のデバイスで編集中です。しばらくしてから同期してください。',
    '다른 기기에서 수정 중입니다. 잠시 후 다시 동기화하세요.',
    'Ein anderes Gerät bearbeitet die Daten. Gleich erneut synchronisieren.',
    'Un autre appareil modifie les données. Resynchronisez dans un instant.',
    'Otro dispositivo está editando. Sincroniza de nuevo en breve.',
    'Outro dispositivo está editando. Sincronize novamente em instantes.'
  ],
  '单次导入最多 10,000 行。': [
    'Each import supports at most 10,000 rows.',
    '單次導入最多 10,000 行。',
    '1回のインポートは10,000行までです。',
    '한 번에 최대 10,000행을 가져올 수 있습니다.',
    'Je Import sind höchstens 10.000 Zeilen möglich.',
    'Chaque importation accepte au maximum 10 000 lignes.',
    'Cada importación admite hasta 10.000 filas.',
    'Cada importação suporta até 10.000 linhas.'
  ],
  '同步期间本地数据持续变化，请稍后重试。已保留本地修改。': [
    'Local data kept changing during sync. Retry shortly. Your local edits are preserved.',
    '同步期間本地數據持續變化，請稍後重試。已保留本地修改。',
    '同期中にローカルデータが変更され続けました。後で再試行してください。ローカルの変更は保持されています。',
    '동기화 중 로컬 데이터가 계속 변경되었습니다. 잠시 후 다시 시도하세요. 로컬 변경 사항은 유지됩니다.',
    'Lokale Daten änderten sich fortlaufend beim Synchronisieren. Später erneut versuchen. Lokale Änderungen bleiben erhalten.',
    'Les données locales ont continué à changer pendant la synchronisation. Réessayez plus tard. Vos modifications sont conservées.',
    'Los datos locales cambiaron continuamente durante la sincronización. Reintenta en breve. Se conservan tus cambios locales.',
    'Os dados locais continuaram mudando durante a sincronização. Tente novamente em instantes. Suas alterações foram preservadas.'
  ],
  '备份中的记录 ID 与其他订阅冲突，已停止恢复。': [
    'Backup record IDs conflict with other subscriptions. Restore stopped.',
    '備份中的記錄 ID 與其他訂閱衝突，已停止恢復。',
    'バックアップの記録IDが他のサブスクリプションと競合しています。復元を停止しました。',
    '백업 기록 ID가 다른 구독과 충돌합니다. 복원을 중지했습니다.',
    'Backup-Datensatz-IDs kollidieren mit anderen Abonnements. Wiederherstellung gestoppt.',
    "Les ID de la sauvegarde sont en conflit avec d'autres abonnements. Restauration arrêtée.",
    'Los ID de la copia entran en conflicto con otras suscripciones. Restauración detenida.',
    'Os IDs do backup conflitam com outras assinaturas. Restauração interrompida.'
  ],
  '备份必须是普通文件。': [
    'A backup must be a regular file.',
    '備份必須是普通文件。',
    'バックアップは通常ファイルである必要があります。',
    '백업은 일반 파일이어야 합니다.',
    'Ein Backup muss eine reguläre Datei sein.',
    'Une sauvegarde doit être un fichier ordinaire.',
    'La copia debe ser un archivo normal.',
    'O backup deve ser um arquivo regular.'
  ],
  '尝试次数较多，请稍后重试。': [
    'Too many attempts. Retry later.',
    '嘗試次數較多，請稍後重試。',
    '試行回数が多すぎます。しばらくしてから再試行してください。',
    '시도 횟수가 너무 많습니다. 나중에 다시 시도하세요.',
    'Zu viele Versuche. Später erneut versuchen.',
    'Trop de tentatives. Réessayez plus tard.',
    'Demasiados intentos. Reintenta más tarde.',
    'Muitas tentativas. Tente novamente mais tarde.'
  ],
  '恢复副本必须是普通文件。': [
    'A recovery copy must be a regular file.',
    '恢復副本必須是普通文件。',
    '復元用コピーは通常ファイルである必要があります。',
    '복구 사본은 일반 파일이어야 합니다.',
    'Eine Wiederherstellungskopie muss eine reguläre Datei sein.',
    'Une copie de récupération doit être un fichier ordinaire.',
    'La copia de recuperación debe ser un archivo normal.',
    'A cópia de recuperação deve ser um arquivo regular.'
  ],
  '找不到订阅，请关联已有订阅或配置新订阅。': [
    'Subscription not found. Link an existing subscription or configure a new one.',
    '找不到訂閱，請關聯已有訂閱或配置新訂閱。',
    'サブスクリプションが見つかりません。既存の項目に関連付けるか、新規設定してください。',
    '구독을 찾을 수 없습니다. 기존 구독에 연결하거나 새 구독을 설정하세요.',
    'Abonnement nicht gefunden. Vorhandenes zuordnen oder ein neues einrichten.',
    'Abonnement introuvable. Associez un abonnement existant ou créez-en un.',
    'Suscripción no encontrada. Vincula una existente o configura una nueva.',
    'Assinatura não encontrada. Vincule uma existente ou configure uma nova.'
  ],
  '数据库完整性检查未通过。': [
    'Database integrity check failed.',
    '數據庫完整性檢查未通過。',
    'データベースの整合性検証に失敗しました。',
    '데이터베이스 무결성 검사에 실패했습니다.',
    'Integritätsprüfung der Datenbank fehlgeschlagen.',
    "Échec du contrôle d'intégrité de la base.",
    'Error al comprobar la integridad de la base de datos.',
    'Falha na verificação de integridade do banco de dados.'
  ],
  '数据库由其他版本创建，请升级到对应版本后重试，或明确选择一个兼容副本。': [
    'The database was created by another version. Upgrade to the matching version and retry, or explicitly choose a compatible copy.',
    '數據庫由其他版本創建，請升級到對應版本後重試，或明確選擇一個兼容副本。',
    'データベースは別のバージョンで作成されています。対応版に更新して再試行するか、互換性のあるコピーを明示的に選んでください。',
    '데이터베이스가 다른 버전에서 생성되었습니다. 해당 버전으로 업그레이드 후 다시 시도하거나 호환되는 사본을 직접 선택하세요.',
    'Die Datenbank stammt aus einer anderen Version. Passende Version installieren und erneut versuchen oder ausdrücklich eine kompatible Kopie wählen.',
    "La base provient d'une autre version. Installez la version correspondante et réessayez, ou choisissez explicitement une copie compatible.",
    'La base se creó con otra versión. Actualiza a la versión correspondiente y reintenta, o elige expresamente una copia compatible.',
    'O banco foi criado por outra versão. Atualize para a versão correspondente e tente novamente, ou escolha explicitamente uma cópia compatível.'
  ],
  '数据库由较新版本创建，请升级 Renewal 后再打开。': [
    'The database was created by a newer version. Update Renewal before opening it.',
    '數據庫由較新版本創建，請升級 Renewal 後再打開。',
    'データベースは新しいバージョンで作成されています。Renewalを更新してから開いてください。',
    '데이터베이스가 더 새 버전에서 생성되었습니다. Renewal을 업데이트한 후 여세요.',
    'Die Datenbank stammt aus einer neueren Version. Renewal vor dem Öffnen aktualisieren.',
    "La base provient d'une version plus récente. Mettez Renewal à jour avant de l'ouvrir.",
    'La base se creó con una versión más reciente. Actualiza Renewal antes de abrirla.',
    'O banco foi criado por uma versão mais recente. Atualize o Renewal antes de abrir.'
  ],
  '更新包版本不匹配。': [
    'The update package version does not match.',
    '更新包版本不匹配。',
    '更新パッケージのバージョンが一致しません。',
    '업데이트 패키지 버전이 일치하지 않습니다.',
    'Die Version des Updatepakets stimmt nicht überein.',
    'La version du paquet de mise à jour ne correspond pas.',
    'La versión del paquete de actualización no coincide.',
    'A versão do pacote de atualização não corresponde.'
  ],
  '更新账单时应扣日期需与已有记录一致；其他日期请新增。': [
    'An updated bill must keep its existing due date. Add a new bill for another date.',
    '更新賬單時應扣日期需與已有記錄一致；其他日期請新增。',
    '請求の更新では既存の請求予定日を保持してください。別の日付は新規追加してください。',
    '청구서를 업데이트할 때 기존 결제 예정일을 유지해야 합니다. 다른 날짜는 새로 추가하세요.',
    'Beim Ändern das vorhandene Fälligkeitsdatum behalten. Für andere Daten eine neue Rechnung anlegen.',
    'La facture modifiée doit garder son échéance. Créez une facture pour une autre date.',
    'La factura actualizada debe conservar su vencimiento. Añade otra para una fecha distinta.',
    'A fatura atualizada deve manter o vencimento existente. Adicione outra para uma data diferente.'
  ],
  '本地加密已经启用。': [
    'Local encryption is already enabled.',
    '本地加密已經啟用。',
    'ローカル暗号化は既に有効です。',
    '로컬 암호화가 이미 활성화되어 있습니다.',
    'Lokale Verschlüsselung ist bereits aktiviert.',
    'Le chiffrement local est déjà activé.',
    'El cifrado local ya está activado.',
    'A criptografia local já está ativada.'
  ],
  '本地账本已加密，请保持新备份加密。': [
    'The local ledger is encrypted. Keep new backups encrypted.',
    '本地賬本已加密，請保持新備份加密。',
    'ローカル台帳は暗号化されています。新しいバックアップも暗号化してください。',
    '로컬 장부가 암호화되어 있습니다. 새 백업도 암호화 상태로 유지하세요.',
    'Das lokale Datenbuch ist verschlüsselt. Neue Backups ebenfalls verschlüsseln.',
    'Le registre local est chiffré. Conservez le chiffrement des nouvelles sauvegardes.',
    'El registro local está cifrado. Mantén cifradas las nuevas copias.',
    'O registro local está criptografado. Mantenha os novos backups criptografados.'
  ],
  '正在处理安全设置或同步，请稍后重试。': [
    'Security settings or sync are being processed. Retry shortly.',
    '正在處理安全設置或同步，請稍後重試。',
    'セキュリティ設定または同期を処理中です。しばらくしてから再試行してください。',
    '보안 설정 또는 동기화를 처리 중입니다. 잠시 후 다시 시도하세요.',
    'Sicherheitseinstellungen oder Synchronisation werden verarbeitet. Gleich erneut versuchen.',
    'Traitement des paramètres de sécurité ou de la synchronisation. Réessayez dans un instant.',
    'Se están procesando los ajustes de seguridad o la sincronización. Reintenta en breve.',
    'Processando configurações de segurança ou sincronização. Tente novamente em instantes.'
  ],
  '正在处理安全设置，请稍后重试。': [
    'Security settings are being processed. Retry shortly.',
    '正在處理安全設置，請稍後重試。',
    'セキュリティ設定を処理中です。しばらくしてから再試行してください。',
    '보안 설정을 처리 중입니다. 잠시 후 다시 시도하세요.',
    'Sicherheitseinstellungen werden verarbeitet. Gleich erneut versuchen.',
    'Traitement des paramètres de sécurité. Réessayez dans un instant.',
    'Se están procesando los ajustes de seguridad. Reintenta en breve.',
    'Processando configurações de segurança. Tente novamente em instantes.'
  ],
  '汇率日期早于已保存数据。': [
    'The rate date is older than the saved data.',
    '匯率日期早於已保存數據。',
    '為替レートの日付が保存済みデータより古くなっています。',
    '환율 날짜가 저장된 데이터보다 이전입니다.',
    'Das Kursdatum ist älter als die gespeicherten Daten.',
    'La date des taux est antérieure aux données enregistrées.',
    'La fecha del tipo de cambio es anterior a los datos guardados.',
    'A data da cotação é anterior aos dados salvos.'
  ],
  '没有需要导入的记录。': [
    'There are no records to import.',
    '沒有需要導入的記錄。',
    'インポートする記録がありません。',
    '가져올 기록이 없습니다.',
    'Keine Datensätze zum Importieren vorhanden.',
    'Aucun enregistrement à importer.',
    'No hay registros para importar.',
    'Não há registros para importar.'
  ],
  '该名称已有订阅，请关联已有记录。': [
    'A subscription with this name exists. Link the existing record.',
    '該名稱已有訂閱，請關聯已有記錄。',
    '同名のサブスクリプションがあります。既存の記録に関連付けてください。',
    '같은 이름의 구독이 있습니다. 기존 기록에 연결하세요.',
    'Ein Abonnement dieses Namens existiert. Vorhandenen Datensatz zuordnen.',
    "Un abonnement de ce nom existe. Associez l'enregistrement existant.",
    'Ya existe una suscripción con este nombre. Vincula el registro existente.',
    'Já existe uma assinatura com esse nome. Vincule o registro existente.'
  ],
  '账单 ID 与其他订阅冲突。': [
    'The bill ID conflicts with another subscription.',
    '賬單 ID 與其他訂閱衝突。',
    '請求IDが他のサブスクリプションと競合しています。',
    '청구서 ID가 다른 구독과 충돌합니다.',
    'Die Rechnungs-ID kollidiert mit einem anderen Abonnement.',
    "L'ID de facture est en conflit avec un autre abonnement.",
    'El ID de factura entra en conflicto con otra suscripción.',
    'O ID da fatura conflita com outra assinatura.'
  ],
  '账单 ID 属于其他订阅，请核对关联。': [
    'The bill ID belongs to another subscription. Check the link.',
    '賬單 ID 屬於其他訂閱，請核對關聯。',
    '請求IDは別のサブスクリプションに属しています。関連付けを確認してください。',
    '청구서 ID가 다른 구독에 속합니다. 연결을 확인하세요.',
    'Die Rechnungs-ID gehört zu einem anderen Abonnement. Zuordnung prüfen.',
    "L'ID de facture appartient à un autre abonnement. Vérifiez l'association.",
    'El ID de factura pertenece a otra suscripción. Revisa la vinculación.',
    'O ID da fatura pertence a outra assinatura. Verifique o vínculo.'
  ],
  '账本必须是普通数据库文件。': [
    'The ledger must be a regular database file.',
    '賬本必須是普通數據庫文件。',
    '台帳は通常のデータベースファイルである必要があります。',
    '장부는 일반 데이터베이스 파일이어야 합니다.',
    'Das Datenbuch muss eine reguläre Datenbankdatei sein.',
    'Le registre doit être un fichier de base de données ordinaire.',
    'El registro debe ser un archivo de base de datos normal.',
    'O registro deve ser um arquivo regular de banco de dados.'
  ],
  '账本正在保存或同步，完成后将锁定。': [
    'The ledger is saving or syncing. It will lock when finished.',
    '賬本正在保存或同步，完成後將鎖定。',
    '台帳を保存または同期しています。完了後にロックします。',
    '장부를 저장하거나 동기화하고 있습니다. 완료 후 잠깁니다.',
    'Das Datenbuch wird gespeichert oder synchronisiert. Danach wird es gesperrt.',
    "Le registre est en cours d'enregistrement ou de synchronisation. Il sera verrouillé ensuite.",
    'El registro se está guardando o sincronizando. Se bloqueará al terminar.',
    'O registro está sendo salvo ou sincronizado. Será bloqueado ao concluir.'
  ],
  '迁移关联文件必须是普通文件。': [
    'Migration companion files must be regular files.',
    '遷移關聯文件必須是普通文件。',
    '移行の関連ファイルは通常ファイルである必要があります。',
    '마이그레이션 관련 파일은 일반 파일이어야 합니다.',
    'Migrations-Begleitdateien müssen reguläre Dateien sein.',
    'Les fichiers associés à la migration doivent être ordinaires.',
    'Los archivos asociados a la migración deben ser archivos normales.',
    'Os arquivos associados à migração devem ser regulares.'
  ],
  '远端响应为空。': [
    'The remote response is empty.',
    '遠端響應為空。',
    'リモートの応答が空です。',
    '원격 응답이 비어 있습니다.',
    'Die entfernte Antwort ist leer.',
    'La réponse distante est vide.',
    'La respuesta remota está vacía.',
    'A resposta remota está vazia.'
  ],
  '无效日期：{value}': [
    'Invalid date: {value}',
    '無效日期：{value}',
    '無効な日付：{value}',
    '잘못된 날짜: {value}',
    'Ungültiges Datum: {value}',
    'Date invalide : {value}',
    'Fecha no válida: {value}',
    'Data inválida: {value}'
  ],
  '{label}须为非负金额，最多两位小数。': [
    '{label} must be a non-negative amount with at most two decimal places.',
    '{label}須為非負金額，最多兩位小數。',
    '{label}は小数点以下2桁までの0以上の金額にしてください。',
    '{label}은 소수점 이하 두 자리 이내의 0 이상 금액이어야 합니다.',
    '{label} muss ein nicht negativer Betrag mit höchstens zwei Dezimalstellen sein.',
    '{label} doit être un montant positif ou nul avec au plus deux décimales.',
    '{label} debe ser un importe no negativo con hasta dos decimales.',
    '{label} deve ser um valor não negativo com até duas casas decimais.'
  ],
  '安装已取消，已下载的更新仍然保留。': [
    'Installation cancelled. The downloaded update is retained.',
    '安裝已取消，已下載的更新仍然保留。',
    'インストールをキャンセルしました。ダウンロード済みの更新は保持されます。',
    '설치를 취소했습니다. 다운로드한 업데이트는 유지됩니다.',
    'Installation abgebrochen. Das heruntergeladene Update bleibt erhalten.',
    'Installation annulée. La mise à jour téléchargée est conservée.',
    'Instalación cancelada. Se conserva la actualización descargada.',
    'Instalação cancelada. A atualização baixada foi mantida.'
  ]
}
