// Compatibility preview only. Installation belongs to the official profile manager.
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const args=process.argv.slice(2)
if(args.some(a=>['--apply','--force','--force-rules','--with-mcp'].includes(a))){console.error('REFUSED: legacy home/config rewriting is disabled. Prepare this package, then use its file: spec with plugin_manager install_bundle; MCP requires separate explicit setup.');process.exitCode=2}
else{
 const root=path.dirname(fileURLToPath(import.meta.url))
 const installSpec = `file:${root.split(path.sep).join('/')}`
 console.log(JSON.stringify({dryRun:true,package:'@local/ultimate-model',directory:root,installSpec,preset:'ultimate-model',writes:[],next:'Run scripts/prepare-install.mjs, then use installSpec with official plugin_manager install_bundle',notice:'No home files, presets, credentials or MCP settings are changed by this preview.'},null,2))
}
