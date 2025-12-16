# ScrollTrigger Monitor WordPress Plugin

Ein modernes WordPress-Plugin mit floatendem Interface zur Überwachung von ScrollTrigger-Elementen, Erstellung von Scroll-basierten Event-Regeln und Export von Standalone-Code.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![WordPress](https://img.shields.io/badge/wordpress-5.0%2B-green.svg)
![License](https://img.shields.io/badge/license-GPL%20v2-orange.svg)

## 🚀 Features

### 📊 **Tab 1: Element Monitor**
- Echtzeit-Überwachung aller Elemente, die am Viewport-Top vorbei scrollen
- Console-Style Display mit Timestamps
- Automatische Element-Erkennung mit intelligenten Selektoren
- Clear-Funktion zum Zurücksetzen der Console

### ⚙️ **Tab 2: Rules Editor**
- Visuelle Erstellung von Scroll-Event-Regeln
- Flexible Trigger-Optionen:
  - **Top of viewport** - Wenn Element die Viewport-Oberseite erreicht
  - **Enter viewport** - Wenn Element in den Viewport eintritt
  - **Leave viewport** - Wenn Element den Viewport verlässt
- Custom JavaScript Code für jede Regel
- LocalStorage-Persistenz (keine Datenbank nötig)
- Live-Execution der Regeln beim Scrollen

### 📤 **Tab 3: Code Export**
- Generiert Standalone-JavaScript-Code
- Funktioniert ohne Plugin (benötigt nur ScrollTrigger Library)
- One-Click Copy-to-Clipboard
- Sauberer, kommentierter Code
- Keine doppelte ScrollTrigger-Ladung

## 📋 Voraussetzungen

- WordPress 5.0 oder höher
- **GSAP ScrollTrigger 3.12.5** muss bereits auf der Website geladen sein
- Moderner Browser mit ES6-Support

## 🔧 Installation

1. **Download** - Clone oder download dieses Repository
2. **Upload** - Kopiere den `scroll-trigger` Ordner nach `/wp-content/plugins/`
3. **Aktivieren** - Gehe zu WordPress Admin → Plugins → Aktiviere "ScrollTrigger Monitor"
4. **Fertig!** - Das floating Interface erscheint automatisch im Frontend (links oben)

## 🎯 Verwendung

### Element-Monitoring aktivieren

1. Öffne eine beliebige Frontend-Seite
2. Das Monitor-Interface erscheint links oben
3. Tab "Monitor" ist standardmäßig aktiv
4. Scrolle auf der Seite - alle Elemente werden automatisch erkannt und geloggt

### Regeln erstellen

```
1. Wechsle zum "Rules"-Tab
2. Klicke auf "+ Add Rule"
3. Element Selector eingeben (z.B. ".my-element", "#hero", "h1")
4. Trigger-Position wählen (top/enter/leave)
5. JavaScript Code eingeben
6. "Save Rule" klicken
```

**Beispiel-Regel:**
```javascript
// Selector: .hero-section
// Trigger: Top of viewport
// Code:
console.log('Hero reached top!');
element.classList.add('is-sticky');
gsap.to(element, { opacity: 0.5, duration: 0.3 });
```

### Code exportieren

1. Wechsle zum "Export"-Tab
2. Alle Regeln werden als Standalone-Code angezeigt
3. Klicke "📋 Copy Code"
4. Füge den Code in deine eigene JavaScript-Datei ein
5. Der Code funktioniert komplett ohne das Plugin

**Wichtig:** Stelle sicher, dass ScrollTrigger vor deinem Code geladen wird!

## 🎨 Interface Features

- **Collapsible** - Klicke auf das Toggle-Icon (−/+) zum Ein-/Ausklappen
- **Tab-Switching** - Wechsle zwischen Monitor, Rules und Export
- **LocalStorage** - Interface-Status bleibt beim Neuladen erhalten
- **Moderne UI** - Glassmorphism, Dark Theme, smooth Animationen
- **Responsive** - Funktioniert auf Desktop und Tablet

## 💻 Verfügbare Variablen in Rules

Beim Schreiben von Rule-Code hast du Zugriff auf:

| Variable | Beschreibung |
|----------|-------------|
| `element` | Das DOM-Element, das den Trigger ausgelöst hat |
| `selector` | Der CSS-Selector der Regel |
| `gsap` | GSAP-Bibliothek (falls geladen) |
| `ScrollTrigger` | ScrollTrigger-Bibliothek |

## 🗂️ Dateistruktur

```
scroll-trigger/
├── scroll-trigger-monitor.php    # Main Plugin File
├── README.md                      # Diese Datei
├── assets/
│   ├── css/
│   │   └── monitor-interface.css # Styling
│   └── js/
│       ├── monitor-core.js        # Core (Tabs, LocalStorage)
│       ├── element-monitor.js     # Element Monitoring
│       ├── rules-editor.js        # Rules CRUD + Execution
│       └── code-export.js         # Code Generation
└── templates/
    └── monitor-interface.php      # HTML Template
```

## 🔍 Technische Details

### ScrollTrigger Integration

Das Plugin nutzt die **bereits vorhandene** ScrollTrigger-Library auf deiner Website. Es wird **keine** eigene Kopie geladen, weder im Plugin noch im exportierten Code.

```javascript
// Das Plugin prüft auf ScrollTrigger
if (typeof ScrollTrigger === 'undefined') {
    console.warn('ScrollTrigger not found');
    return;
}
```

### LocalStorage Schema

Regeln werden im Browser LocalStorage gespeichert:

```javascript
{
  "stm-rules": [
    {
      "id": 1234567890,
      "selector": ".hero",
      "trigger": "top",
      "code": "console.log('test');",
      "enabled": true
    }
  ],
  "stm-collapsed": false,
  "stm-active-tab": "monitor"
}
```

## 🐛 Troubleshooting

### Interface erscheint nicht

- ✅ Plugin aktiviert?
- ✅ Im Frontend (nicht im Admin)?
- ✅ Browser-Console auf Fehler prüfen

### "ScrollTrigger not found" Warnung

- ✅ GSAP und ScrollTrigger auf der Website geladen?
- ✅ Vor dem Plugin geladen?
- ✅ Version 3.12.5 oder kompatibel?

### Regeln werden nicht ausgeführt

- ✅ Element-Selector korrekt?
- ✅ Element existiert auf der Seite?
- ✅ JavaScript-Code ohne Syntax-Fehler?
- ✅ Browser-Console auf Fehler prüfen

## 📝 Changelog

### Version 1.0.0
- Initial Release
- Element Monitor mit Echtzeit-Erkennung
- Rules Editor mit LocalStorage
- Code Export Funktionalität
- Modernes UI mit Glassmorphism
- Collapsible Interface

## 🤝 Contributing

Contributions sind willkommen! 

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/amazing-feature`)
3. Commit deine Änderungen (`git commit -m 'Add amazing feature'`)
4. Push zum Branch (`git push origin feature/amazing-feature`)
5. Öffne einen Pull Request

## 📄 License

Dieses Plugin ist lizenziert unter der [GPL v2 (or later)](https://www.gnu.org/licenses/gpl-2.0.html).

## 👤 Author

Erstellt mit ❤️ für besseres ScrollTrigger-Development

## 🔗 Links

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [WordPress Plugin Development](https://developer.wordpress.org/plugins/)

---

**Hinweis:** Dieses Plugin ist für Development und Testing konzipiert. Für Production-Websites empfiehlt es sich, den exportierten Code zu verwenden und das Plugin zu deaktivieren.
