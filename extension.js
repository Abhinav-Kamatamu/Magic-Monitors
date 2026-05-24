import Clutter from 'gi://Clutter';
import St from 'gi://St';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';

import Gio from 'gi://Gio';

import {Extension, gettext as _} from 'resource:///org/gnome/shell/extensions/extension.js';


export default class ExampleExtension extends Extension {
    enable() {
        // Create a panel button
        this._indicator = new PanelMenu.Button(0.0, this.metadata.name, false);

        // Add an icon
        const icon = new St.Icon({
            icon_name: 'face-laugh-symbolic',
            style_class: 'system-status-icon',
        });
        this._indicator.add_child(icon);

        // Add the indicator to the panel
        Main.panel.addToStatusArea(this.uuid, this._indicator);

        // Add a menu item to open the preferences window
        this._indicator.menu.addAction(_('Preferences'),
            () => this.openPreferences());

        // Create a new GSettings object, and bind the "show-indicator"
        // setting to the "visible" property.
        this._settings = this.getSettings();
        this._settings.bind('show-indicator', this._indicator, 'visible',
            Gio.SettingsBindFlags.DEFAULT);

        // Watch for changes to a specific setting
        this._settings.connect('changed::show-indicator', (settings, key) => {
            console.debug(`${key} = ${settings.get_value(key).print(true)}`);
        });
    }

    disable() {
        this._indicator?.destroy();
        this._indicator = null;
        this._settings = null;
    }
}


// class MyOverlayManager {
//     constructor() {
//         this._overlays = [];
//     }

//     enable() {
//         // 1. Loop through all connected monitors
//         for (const monitor of Main.layoutManager.monitors) {
//             // 2. Create a fullscreen box matching the monitor size
//             let overlay = new St.BoxLayout({
//                 style: 'background-color: rgba(0, 0, 0, 0.8);',
//                 reactive: true, // Allows it to catch mouse clicks
//                 x: monitor.x,
//                 y: monitor.y,
//                 width: monitor.width,
//                 height: monitor.height,
//             });

//             // 3. Add monitor-specific UI elements here
//             let customButton = new St.Button({ label: `Monitor ${monitor.index} Control` });
//             overlay.add_child(customButton);

//             // 4. Push to the absolute top of the visual stack
//             Main.layoutManager.uiGroup.add_child(overlay);
//             this._overlays.push(overlay);
//         }

//         // 5. Freeze input to everything else
//         Main.pushModal(this._overlays[0]); 
//     }

//     disable() {
//         Main.popModal(this._overlays[0]);
//         for (let overlay of this._overlays) {
//             overlay.destroy();
//         }
//         this._overlays = [];
//     }
// }