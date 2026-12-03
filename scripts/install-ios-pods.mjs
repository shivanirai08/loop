import { spawnSync } from 'node:child_process';
import path from 'node:path';

if (process.platform !== 'darwin') {
  process.stdout.write('Skipping CocoaPods installation because this is not macOS.\n');
} else {
  const result = spawnSync('pod', ['install'], {
    cwd: path.join(import.meta.dirname, '..', 'ios'),
    stdio: 'inherit',
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
