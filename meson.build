project('monitor-alignment-tool', 'c', version: '1.0')

i18n = import('i18n')
gnome = import('gnome')

extension_sources = [
  'src/extension.js',
  'src/prefs.js',
]

schema_conf = configuration_data()
schema_conf.set('GETTEXT_PACKAGE', 'magic-monitors')

schemas = 'schemas/org.gnome.shell.extensions.magic-monitors.gschema.xml'
configure_file(
  input: schemas,
  output: 'org.gnome.shell.extensions.magic-monitors.gschema.xml',
  configuration: schema_conf,
  install_dir: join_paths(get_option('datadir'), 'glib-2.0', 'schemas'),
)

i18n.merge_file(
  input: 'metadata.json.in',
  output: 'metadata.json',
  po_dir: join_paths(meson.project_source_root(), 'po'),
  install: true,
  install_dir: join_paths(get_option('datadir'), 'gnome-shell', 'extensions', 'magic-monitors@abhinav-kamatamu.github.io'),
)

install_data(extension_sources,
  install_dir: join_paths(get_option('datadir'), 'gnome-shell', 'extensions', 'magic-monitors@abhinav-kamatamu.github.io', 'src'),
)
