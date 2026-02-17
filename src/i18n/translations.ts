export type Language = 'en' | 'ru' | 'he' | 'uk';

type TranslationKeys = {
    // Navigation
    'nav.dashboard': string;
    'nav.scripts': string;
    'nav.agents': string;
    'nav.flow': string;
    'nav.sheets': string;
    'nav.objections': string;
    'nav.settings': string;
    'nav.tester': string;

    // Common
    'common.save': string;
    'common.cancel': string;
    'common.delete': string;
    'common.edit': string;
    'common.add': string;
    'common.search': string;
    'common.loading': string;
    'common.success': string;
    'common.error': string;
    'common.copy': string;
    'common.close': string;
    'common.apply': string;

    // Dashboard
    'dashboard.title': string;
    'dashboard.subtitle': string;
    'dashboard.totalCalls': string;
    'dashboard.successRate': string;
    'dashboard.avgDuration': string;
    'dashboard.recentActivity': string;
    'dashboard.weeklyAnalytics': string;
    'dashboard.performance': string;
    'dashboard.noActivity': string;

    // Scripts
    'scripts.title': string;
    'scripts.subtitle': string;
    'scripts.new': string;
    'scripts.library': string;
    'scripts.content': string;
    'scripts.placeholder': string;
    'scripts.saved': string;

    // Flow Editor
    'flow.title': string;
    'flow.subtitle': string;
    'flow.addBlock': string;
    'flow.properties': string;
    'flow.blockType': string;
    'flow.greeting': string;
    'flow.question': string;
    'flow.response': string;
    'flow.condition': string;
    'flow.action': string;
    'flow.end': string;

    // AI Agents
    'agents.title': string;
    'agents.subtitle': string;
    'agents.start': string;
    'agents.stop': string;
    'agents.status': string;
    'agents.idle': string;
    'agents.processing': string;
    'agents.active': string;
    'agents.logs': string;
    'agents.noLogs': string;

    // Sheets Integration
    'sheets.title': string;
    'sheets.subtitle': string;
    'sheets.connect': string;
    'sheets.connected': string;
    'sheets.disconnected': string;
    'sheets.spreadsheetId': string;
    'sheets.sheetName': string;
    'sheets.import': string;
    'sheets.export': string;
    'sheets.sync': string;
    'sheets.lastSync': string;

    // Objections Library
    'objections.title': string;
    'objections.subtitle': string;
    'objections.total': string;
    'objections.conversion': string;
    'objections.used': string;
    'objections.allCategories': string;
    'objections.price': string;
    'objections.timing': string;
    'objections.need': string;
    'objections.trust': string;
    'objections.competitor': string;
    'objections.authority': string;
    'objections.other': string;
    'objections.responses': string;
    'objections.addResponse': string;
    'objections.noResults': string;
    'objections.resetFilters': string;

    // Settings
    'settings.title': string;
    'settings.subtitle': string;
    'settings.identity': string;
    'settings.identityDesc': string;
    'settings.companyName': string;
    'settings.website': string;
    'settings.aiAgent': string;
    'settings.aiAgentDesc': string;
    'settings.agentName': string;
    'settings.voiceSpeed': string;
    'settings.interface': string;
    'settings.interfaceDesc': string;
    'settings.theme': string;
    'settings.darkMode': string;
    'settings.lightMode': string;
    'settings.language': string;
    'settings.fontSize': string;
    'settings.fontFamily': string;
    'settings.transmission': string;
    'settings.transmissionDesc': string;
    'settings.autoDial': string;
    'settings.autoDialDesc': string;
    'settings.recordCalls': string;
    'settings.recordCallsDesc': string;
    'settings.transcription': string;
    'settings.transcriptionDesc': string;
    'settings.security': string;
    'settings.securityDesc': string;
    'settings.masking': string;
    'settings.maskingDesc': string;
    'settings.timeLimit': string;
    'settings.timeLimitDesc': string;
    'settings.saveChanges': string;
    'settings.saving': string;
    'settings.saved': string;
    'settings.savedDesc': string;
};

export const translations: Record<Language, TranslationKeys> = {
    en: {
        // Navigation
        'nav.dashboard': 'Dashboard',
        'nav.scripts': 'Scripts',
        'nav.agents': 'AI Agents',
        'nav.flow': 'Flow Editor',
        'nav.sheets': 'Sheets',
        'nav.objections': 'Objections',
        'nav.settings': 'Settings',
        'nav.tester': 'Tester',

        // Common
        'common.save': 'Save',
        'common.cancel': 'Cancel',
        'common.delete': 'Delete',
        'common.edit': 'Edit',
        'common.add': 'Add',
        'common.search': 'Search',
        'common.loading': 'Loading',
        'common.success': 'Success',
        'common.error': 'Error',
        'common.copy': 'Copy',
        'common.close': 'Close',
        'common.apply': 'Apply',

        // Dashboard
        'dashboard.title': 'YOUR DASHBOARD',
        'dashboard.subtitle': 'Real-time Analytics • Performance Metrics',
        'dashboard.totalCalls': 'Total Calls',
        'dashboard.successRate': 'Success Rate',
        'dashboard.avgDuration': 'Avg Duration',
        'dashboard.recentActivity': 'Recent Activity',
        'dashboard.weeklyAnalytics': 'Weekly Analytics',
        'dashboard.performance': 'Performance',
        'dashboard.noActivity': 'No recent activity',

        // Scripts
        'scripts.title': 'SCRIPT LIBRARY',
        'scripts.subtitle': 'Conversation Templates • AI Training',
        'scripts.new': 'New Script',
        'scripts.library': 'Script Library',
        'scripts.content': 'Script Content',
        'scripts.placeholder': 'Enter your script content here...',
        'scripts.saved': 'Script saved successfully',

        // Flow Editor
        'flow.title': 'FLOW DESIGNER',
        'flow.subtitle': 'Visual Script Builder • Node-Based Interface',
        'flow.addBlock': 'Add Block',
        'flow.properties': 'Properties',
        'flow.blockType': 'Block Type',
        'flow.greeting': 'Greeting',
        'flow.question': 'Question',
        'flow.response': 'Response',
        'flow.condition': 'Condition',
        'flow.action': 'Action',
        'flow.end': 'End',

        // AI Agents
        'agents.title': 'NEURAL CONSOLE',
        'agents.subtitle': 'AI Processing • Live Monitoring',
        'agents.start': 'Start Agent',
        'agents.stop': 'Stop Agent',
        'agents.status': 'Status',
        'agents.idle': 'Idle',
        'agents.processing': 'Processing',
        'agents.active': 'Active',
        'agents.logs': 'Activity Logs',
        'agents.noLogs': 'No activity logs yet',

        // Sheets Integration
        'sheets.title': 'DATA BRIDGE',
        'sheets.subtitle': 'Google Sheets Sync • Real-time Integration',
        'sheets.connect': 'Connect',
        'sheets.connected': 'Connected',
        'sheets.disconnected': 'Disconnected',
        'sheets.spreadsheetId': 'Spreadsheet ID',
        'sheets.sheetName': 'Sheet Name',
        'sheets.import': 'Import',
        'sheets.export': 'Export',
        'sheets.sync': 'Sync Now',
        'sheets.lastSync': 'Last Sync',

        // Objections Library
        'objections.title': 'OBJECTION MATRIX',
        'objections.subtitle': 'Neural Response Database • Active Learning',
        'objections.total': 'Total Objections',
        'objections.conversion': 'Avg Conversion',
        'objections.used': 'Total Uses',
        'objections.allCategories': 'All Categories',
        'objections.price': 'Price',
        'objections.timing': 'Timing',
        'objections.need': 'Need',
        'objections.trust': 'Trust',
        'objections.competitor': 'Competitor',
        'objections.authority': 'Authority',
        'objections.other': 'Other',
        'objections.responses': 'Recommended Responses',
        'objections.addResponse': 'Add Response',
        'objections.noResults': 'No objections found',
        'objections.resetFilters': 'Reset Filters',

        // Settings
        'settings.title': 'NEURAL CONFIG',
        'settings.subtitle': 'System Parameters • Precision Tuning',
        'settings.identity': 'Identity & Branding',
        'settings.identityDesc': 'Organizational Signature Matrix',
        'settings.companyName': 'Company Name',
        'settings.website': 'Website',
        'settings.aiAgent': 'Neural Emissary',
        'settings.aiAgentDesc': 'Personality & Vocal Frequency Tuning',
        'settings.agentName': 'Agent Name',
        'settings.voiceSpeed': 'Voice Speed',
        'settings.interface': 'Visual Interface Layer',
        'settings.interfaceDesc': 'Global Experience Customization',
        'settings.theme': 'Visual Theme',
        'settings.darkMode': 'Dark Mode',
        'settings.lightMode': 'Light Mode',
        'settings.language': 'Language',
        'settings.fontSize': 'Font Size',
        'settings.fontFamily': 'Font Family',
        'settings.transmission': 'Transmission',
        'settings.transmissionDesc': 'Operational Protocols',
        'settings.autoDial': 'Auto-Cycle',
        'settings.autoDialDesc': 'Recursive dial on fail',
        'settings.recordCalls': 'Archive',
        'settings.recordCallsDesc': 'Neural wave storage',
        'settings.transcription': 'Transcribe',
        'settings.transcriptionDesc': 'Wave to glyph conversion',
        'settings.security': 'Cyber Safety',
        'settings.securityDesc': 'Encryption & Guarding',
        'settings.masking': 'Matrix Mask',
        'settings.maskingDesc': 'Obfuscate logs',
        'settings.timeLimit': 'Temporal Guard',
        'settings.timeLimitDesc': 'Enforce active cycles',
        'settings.saveChanges': 'Apply Changes',
        'settings.saving': 'Syncing...',
        'settings.saved': 'Settings Synchronized',
        'settings.savedDesc': 'Neural configuration updated across all clusters.',
    },

    ru: {
        // Navigation
        'nav.dashboard': 'Дашборд',
        'nav.scripts': 'Скрипты',
        'nav.agents': 'AI Агенты',
        'nav.flow': 'Редактор потоков',
        'nav.sheets': 'Таблицы',
        'nav.objections': 'Возражения',
        'nav.settings': 'Настройки',
        'nav.tester': 'Тестер',

        // Common
        'common.save': 'Сохранить',
        'common.cancel': 'Отмена',
        'common.delete': 'Удалить',
        'common.edit': 'Редактировать',
        'common.add': 'Добавить',
        'common.search': 'Поиск',
        'common.loading': 'Загрузка',
        'common.success': 'Успешно',
        'common.error': 'Ошибка',
        'common.copy': 'Копировать',
        'common.close': 'Закрыть',
        'common.apply': 'Применить',

        // Dashboard
        'dashboard.title': 'ТВОЙ ДАШБОРД',
        'dashboard.subtitle': 'Аналитика в реальном времени • Метрики производительности',
        'dashboard.totalCalls': 'Всего звонков',
        'dashboard.successRate': 'Успешность',
        'dashboard.avgDuration': 'Средняя длительность',
        'dashboard.recentActivity': 'Недавняя активность',
        'dashboard.weeklyAnalytics': 'Недельная аналитика',
        'dashboard.performance': 'Производительность',
        'dashboard.noActivity': 'Нет недавней активности',

        // Scripts
        'scripts.title': 'БИБЛИОТЕКА СКРИПТОВ',
        'scripts.subtitle': 'Шаблоны разговоров • Обучение AI',
        'scripts.new': 'Новый скрипт',
        'scripts.library': 'Библиотека скриптов',
        'scripts.content': 'Содержимое скрипта',
        'scripts.placeholder': 'Введите содержимое скрипта здесь...',
        'scripts.saved': 'Скрипт успешно сохранен',

        // Flow Editor
        'flow.title': 'ДИЗАЙНЕР ПОТОКОВ',
        'flow.subtitle': 'Визуальный конструктор • Интерфейс на основе узлов',
        'flow.addBlock': 'Добавить блок',
        'flow.properties': 'Свойства',
        'flow.blockType': 'Тип блока',
        'flow.greeting': 'Приветствие',
        'flow.question': 'Вопрос',
        'flow.response': 'Ответ',
        'flow.condition': 'Условие',
        'flow.action': 'Действие',
        'flow.end': 'Конец',

        // AI Agents
        'agents.title': 'НЕЙРОННАЯ КОНСОЛЬ',
        'agents.subtitle': 'AI Обработка • Мониторинг в реальном времени',
        'agents.start': 'Запустить агента',
        'agents.stop': 'Остановить агента',
        'agents.status': 'Статус',
        'agents.idle': 'Ожидание',
        'agents.processing': 'Обработка',
        'agents.active': 'Активен',
        'agents.logs': 'Журнал активности',
        'agents.noLogs': 'Журнал активности пуст',

        // Sheets Integration
        'sheets.title': 'МОСТ ДАННЫХ',
        'sheets.subtitle': 'Синхронизация Google Sheets • Интеграция в реальном времени',
        'sheets.connect': 'Подключить',
        'sheets.connected': 'Подключено',
        'sheets.disconnected': 'Отключено',
        'sheets.spreadsheetId': 'ID таблицы',
        'sheets.sheetName': 'Название листа',
        'sheets.import': 'Импорт',
        'sheets.export': 'Экспорт',
        'sheets.sync': 'Синхронизировать',
        'sheets.lastSync': 'Последняя синхронизация',

        // Objections Library
        'objections.title': 'МАТРИЦА ВОЗРАЖЕНИЙ',
        'objections.subtitle': 'База нейронных ответов • Активное обучение',
        'objections.total': 'Всего возражений',
        'objections.conversion': 'Средняя конверсия',
        'objections.used': 'Всего использований',
        'objections.allCategories': 'Все категории',
        'objections.price': 'Цена',
        'objections.timing': 'Время',
        'objections.need': 'Потребность',
        'objections.trust': 'Доверие',
        'objections.competitor': 'Конкурент',
        'objections.authority': 'Полномочия',
        'objections.other': 'Другое',
        'objections.responses': 'Рекомендуемые ответы',
        'objections.addResponse': 'Добавить ответ',
        'objections.noResults': 'Возражения не найдены',
        'objections.resetFilters': 'Сбросить фильтры',

        // Settings
        'settings.title': 'НЕЙРОННАЯ КОНФИГУРАЦИЯ',
        'settings.subtitle': 'Системные параметры • Точная настройка',
        'settings.identity': 'Идентичность и брендинг',
        'settings.identityDesc': 'Матрица организационной подписи',
        'settings.companyName': 'Название компании',
        'settings.website': 'Веб-сайт',
        'settings.aiAgent': 'Нейронный эмиссар',
        'settings.aiAgentDesc': 'Личность и настройка голосовой частоты',
        'settings.agentName': 'Имя агента',
        'settings.voiceSpeed': 'Скорость голоса',
        'settings.interface': 'Визуальный интерфейс',
        'settings.interfaceDesc': 'Глобальная настройка опыта',
        'settings.theme': 'Визуальная тема',
        'settings.darkMode': 'Темный режим',
        'settings.lightMode': 'Светлый режим',
        'settings.language': 'Язык',
        'settings.fontSize': 'Размер шрифта',
        'settings.fontFamily': 'Семейство шрифтов',
        'settings.transmission': 'Передача',
        'settings.transmissionDesc': 'Операционные протоколы',
        'settings.autoDial': 'Авто-цикл',
        'settings.autoDialDesc': 'Повторный набор при неудаче',
        'settings.recordCalls': 'Архив',
        'settings.recordCallsDesc': 'Хранение нейронных волн',
        'settings.transcription': 'Транскрипция',
        'settings.transcriptionDesc': 'Преобразование волны в глифы',
        'settings.security': 'Кибербезопасность',
        'settings.securityDesc': 'Шифрование и защита',
        'settings.masking': 'Матричная маска',
        'settings.maskingDesc': 'Обфускация логов',
        'settings.timeLimit': 'Временная защита',
        'settings.timeLimitDesc': 'Принудительные активные циклы',
        'settings.saveChanges': 'Применить изменения',
        'settings.saving': 'Синхронизация...',
        'settings.saved': 'Настройки синхронизированы',
        'settings.savedDesc': 'Нейронная конфигурация обновлена во всех кластерах.',
    },

    he: {
        // Navigation
        'nav.dashboard': 'לוח בקרה',
        'nav.scripts': 'תסריטים',
        'nav.agents': 'סוכני AI',
        'nav.flow': 'עורך זרימה',
        'nav.sheets': 'גיליונות',
        'nav.objections': 'התנגדויות',
        'nav.settings': 'הגדרות',
        'nav.tester': 'בודק',

        // Common
        'common.save': 'שמור',
        'common.cancel': 'ביטול',
        'common.delete': 'מחק',
        'common.edit': 'ערוך',
        'common.add': 'הוסף',
        'common.search': 'חיפוש',
        'common.loading': 'טוען',
        'common.success': 'הצלחה',
        'common.error': 'שגיאה',
        'common.copy': 'העתק',
        'common.close': 'סגור',
        'common.apply': 'החל',

        // Dashboard
        'dashboard.title': 'לוח הבקרה שלך',
        'dashboard.subtitle': 'ניתוח בזמן אמת • מדדי ביצועים',
        'dashboard.totalCalls': 'סה"כ שיחות',
        'dashboard.successRate': 'אחוז הצלחה',
        'dashboard.avgDuration': 'משך ממוצע',
        'dashboard.recentActivity': 'פעילות אחרונה',
        'dashboard.weeklyAnalytics': 'ניתוח שבועי',
        'dashboard.performance': 'ביצועים',
        'dashboard.noActivity': 'אין פעילות אחרונה',

        // Scripts
        'scripts.title': 'ספריית תסריטים',
        'scripts.subtitle': 'תבניות שיחה • אימון AI',
        'scripts.new': 'תסריט חדש',
        'scripts.library': 'ספריית תסריטים',
        'scripts.content': 'תוכן תסריט',
        'scripts.placeholder': 'הזן את תוכן התסריט כאן...',
        'scripts.saved': 'התסריט נשמר בהצלחה',

        // Flow Editor
        'flow.title': 'מעצב זרימה',
        'flow.subtitle': 'בונה תסריט ויזואלי • ממשק מבוסס צמתים',
        'flow.addBlock': 'הוסף בלוק',
        'flow.properties': 'מאפיינים',
        'flow.blockType': 'סוג בלוק',
        'flow.greeting': 'ברכה',
        'flow.question': 'שאלה',
        'flow.response': 'תגובה',
        'flow.condition': 'תנאי',
        'flow.action': 'פעולה',
        'flow.end': 'סוף',

        // AI Agents
        'agents.title': 'קונסולה עצבית',
        'agents.subtitle': 'עיבוד AI • ניטור חי',
        'agents.start': 'הפעל סוכן',
        'agents.stop': 'עצור סוכן',
        'agents.status': 'מצב',
        'agents.idle': 'סרק',
        'agents.processing': 'מעבד',
        'agents.active': 'פעיל',
        'agents.logs': 'יומני פעילות',
        'agents.noLogs': 'אין יומני פעילות עדיין',

        // Sheets Integration
        'sheets.title': 'גשר נתונים',
        'sheets.subtitle': 'סנכרון Google Sheets • אינטגרציה בזמן אמת',
        'sheets.connect': 'התחבר',
        'sheets.connected': 'מחובר',
        'sheets.disconnected': 'מנותק',
        'sheets.spreadsheetId': 'מזהה גיליון',
        'sheets.sheetName': 'שם גיליון',
        'sheets.import': 'ייבוא',
        'sheets.export': 'ייצוא',
        'sheets.sync': 'סנכרן עכשיו',
        'sheets.lastSync': 'סנכרון אחרון',

        // Objections Library
        'objections.title': 'מטריצת התנגדויות',
        'objections.subtitle': 'מאגר תגובות עצבי • למידה פעילה',
        'objections.total': 'סה"כ התנגדויות',
        'objections.conversion': 'המרה ממוצעת',
        'objections.used': 'סה"כ שימושים',
        'objections.allCategories': 'כל הקטגוריות',
        'objections.price': 'מחיר',
        'objections.timing': 'תזמון',
        'objections.need': 'צורך',
        'objections.trust': 'אמון',
        'objections.competitor': 'מתחרה',
        'objections.authority': 'סמכות',
        'objections.other': 'אחר',
        'objections.responses': 'תגובות מומלצות',
        'objections.addResponse': 'הוסף תגובה',
        'objections.noResults': 'לא נמצאו התנגדויות',
        'objections.resetFilters': 'אפס מסננים',

        // Settings
        'settings.title': 'תצורה עצבית',
        'settings.subtitle': 'פרמטרי מערכת • כוונון דיוק',
        'settings.identity': 'זהות ומיתוג',
        'settings.identityDesc': 'מטריצת חתימה ארגונית',
        'settings.companyName': 'שם חברה',
        'settings.website': 'אתר אינטרנט',
        'settings.aiAgent': 'שליח עצבי',
        'settings.aiAgentDesc': 'אישיות וכוונון תדר קולי',
        'settings.agentName': 'שם סוכן',
        'settings.voiceSpeed': 'מהירות קול',
        'settings.interface': 'שכבת ממשק ויזואלית',
        'settings.interfaceDesc': 'התאמה אישית של חוויה גלובלית',
        'settings.theme': 'ערכת נושא ויזואלית',
        'settings.darkMode': 'מצב כהה',
        'settings.lightMode': 'מצב בהיר',
        'settings.language': 'שפה',
        'settings.fontSize': 'גודל גופן',
        'settings.fontFamily': 'משפחת גופנים',
        'settings.transmission': 'שידור',
        'settings.transmissionDesc': 'פרוטוקולים תפעוליים',
        'settings.autoDial': 'חיוג אוטומטי',
        'settings.autoDialDesc': 'חיוג חוזר בכישלון',
        'settings.recordCalls': 'ארכיון',
        'settings.recordCallsDesc': 'אחסון גלי עצבי',
        'settings.transcription': 'תמלול',
        'settings.transcriptionDesc': 'המרת גל לגליף',
        'settings.security': 'אבטחת סייבר',
        'settings.securityDesc': 'הצפנה ושמירה',
        'settings.masking': 'מסכת מטריצה',
        'settings.maskingDesc': 'ערפול יומנים',
        'settings.timeLimit': 'שומר זמני',
        'settings.timeLimitDesc': 'אכיפת מחזורים פעילים',
        'settings.saveChanges': 'החל שינויים',
        'settings.saving': 'מסנכרן...',
        'settings.saved': 'הגדרות סונכרנו',
        'settings.savedDesc': 'תצורה עצבית עודכנה בכל האשכולות.',
    },

    uk: {
        // Navigation
        'nav.dashboard': 'Панель',
        'nav.scripts': 'Скрипти',
        'nav.agents': 'AI Агенти',
        'nav.flow': 'Редактор потоків',
        'nav.sheets': 'Таблиці',
        'nav.objections': 'Заперечення',
        'nav.settings': 'Налаштування',
        'nav.tester': 'Тестер',

        // Common
        'common.save': 'Зберегти',
        'common.cancel': 'Скасувати',
        'common.delete': 'Видалити',
        'common.edit': 'Редагувати',
        'common.add': 'Додати',
        'common.search': 'Пошук',
        'common.loading': 'Завантаження',
        'common.success': 'Успішно',
        'common.error': 'Помилка',
        'common.copy': 'Копіювати',
        'common.close': 'Закрити',
        'common.apply': 'Застосувати',

        // Dashboard
        'dashboard.title': 'ТВОЯ ПАНЕЛЬ',
        'dashboard.subtitle': 'Аналітика в реальному часі • Метрики продуктивності',
        'dashboard.totalCalls': 'Всього дзвінків',
        'dashboard.successRate': 'Успішність',
        'dashboard.avgDuration': 'Середня тривалість',
        'dashboard.recentActivity': 'Недавня активність',
        'dashboard.weeklyAnalytics': 'Тижнева аналітика',
        'dashboard.performance': 'Продуктивність',
        'dashboard.noActivity': 'Немає недавньої активності',

        // Scripts
        'scripts.title': 'БІБЛІОТЕКА СКРИПТІВ',
        'scripts.subtitle': 'Шаблони розмов • Навчання AI',
        'scripts.new': 'Новий скрипт',
        'scripts.library': 'Бібліотека скриптів',
        'scripts.content': 'Вміст скрипта',
        'scripts.placeholder': 'Введіть вміст скрипта тут...',
        'scripts.saved': 'Скрипт успішно збережено',

        // Flow Editor
        'flow.title': 'ДИЗАЙНЕР ПОТОКІВ',
        'flow.subtitle': 'Візуальний конструктор • Інтерфейс на основі вузлів',
        'flow.addBlock': 'Додати блок',
        'flow.properties': 'Властивості',
        'flow.blockType': 'Тип блоку',
        'flow.greeting': 'Привітання',
        'flow.question': 'Питання',
        'flow.response': 'Відповідь',
        'flow.condition': 'Умова',
        'flow.action': 'Дія',
        'flow.end': 'Кінець',

        // AI Agents
        'agents.title': 'НЕЙРОННА КОНСОЛЬ',
        'agents.subtitle': 'AI Обробка • Моніторинг у реальному часі',
        'agents.start': 'Запустити агента',
        'agents.stop': 'Зупинити агента',
        'agents.status': 'Статус',
        'agents.idle': 'Очікування',
        'agents.processing': 'Обробка',
        'agents.active': 'Активний',
        'agents.logs': 'Журнал активності',
        'agents.noLogs': 'Журнал активності порожній',

        // Sheets Integration
        'sheets.title': 'МІСТ ДАНИХ',
        'sheets.subtitle': 'Синхронізація Google Sheets • Інтеграція в реальному часі',
        'sheets.connect': 'Підключити',
        'sheets.connected': 'Підключено',
        'sheets.disconnected': 'Відключено',
        'sheets.spreadsheetId': 'ID таблиці',
        'sheets.sheetName': 'Назва аркуша',
        'sheets.import': 'Імпорт',
        'sheets.export': 'Експорт',
        'sheets.sync': 'Синхронізувати',
        'sheets.lastSync': 'Остання синхронізація',

        // Objections Library
        'objections.title': 'МАТРИЦЯ ЗАПЕРЕЧЕНЬ',
        'objections.subtitle': 'База нейронних відповідей • Активне навчання',
        'objections.total': 'Всього заперечень',
        'objections.conversion': 'Середня конверсія',
        'objections.used': 'Всього використань',
        'objections.allCategories': 'Всі категорії',
        'objections.price': 'Ціна',
        'objections.timing': 'Час',
        'objections.need': 'Потреба',
        'objections.trust': 'Довіра',
        'objections.competitor': 'Конкурент',
        'objections.authority': 'Повноваження',
        'objections.other': 'Інше',
        'objections.responses': 'Рекомендовані відповіді',
        'objections.addResponse': 'Додати відповідь',
        'objections.noResults': 'Заперечення не знайдено',
        'objections.resetFilters': 'Скинути фільтри',

        // Settings
        'settings.title': 'НЕЙРОННА КОНФІГУРАЦІЯ',
        'settings.subtitle': 'Системні параметри • Точне налаштування',
        'settings.identity': 'Ідентичність та брендинг',
        'settings.identityDesc': 'Матриця організаційного підпису',
        'settings.companyName': 'Назва компанії',
        'settings.website': 'Веб-сайт',
        'settings.aiAgent': 'Нейронний емісар',
        'settings.aiAgentDesc': 'Особистість та налаштування голосової частоти',
        'settings.agentName': "Ім'я агента",
        'settings.voiceSpeed': 'Швидкість голосу',
        'settings.interface': 'Візуальний інтерфейс',
        'settings.interfaceDesc': 'Глобальне налаштування досвіду',
        'settings.theme': 'Візуальна тема',
        'settings.darkMode': 'Темний режим',
        'settings.lightMode': 'Світлий режим',
        'settings.language': 'Мова',
        'settings.fontSize': 'Розмір шрифту',
        'settings.fontFamily': 'Сімейство шрифтів',
        'settings.transmission': 'Передача',
        'settings.transmissionDesc': 'Операційні протоколи',
        'settings.autoDial': 'Авто-цикл',
        'settings.autoDialDesc': 'Повторний набір при невдачі',
        'settings.recordCalls': 'Архів',
        'settings.recordCallsDesc': 'Зберігання нейронних хвиль',
        'settings.transcription': 'Транскрипція',
        'settings.transcriptionDesc': 'Перетворення хвилі в гліфи',
        'settings.security': 'Кібербезпека',
        'settings.securityDesc': 'Шифрування та захист',
        'settings.masking': 'Матрична маска',
        'settings.maskingDesc': 'Обфускація логів',
        'settings.timeLimit': 'Часовий захист',
        'settings.timeLimitDesc': 'Примусові активні цикли',
        'settings.saveChanges': 'Застосувати зміни',
        'settings.saving': 'Синхронізація...',
        'settings.saved': 'Налаштування синхронізовано',
        'settings.savedDesc': 'Нейронна конфігурація оновлена у всіх кластерах.',
    },
};
