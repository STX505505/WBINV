// Run from the project root. The destination must be a new sibling of the examples.
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const args = process.argv.slice(2)
const noAudio = args.at(-1) === '--no-audio'
if (noAudio) args.pop()
const [slug, company, seconds = '113'] = args
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || '') || slug.endsWith('-th') ||
    !company?.trim() || args.length > 3 || !/^\d+$/.test(seconds) || +seconds < 2) {
  throw Error('Usage: node new-episode.cjs <slug without -th> "Company" [whole seconds >= 2] [--no-audio]')
}
const skill = path.resolve(__dirname, '..')
const source = path.resolve(skill, '../../../seagate-th/assets')
const id = slug + '-th'
const copy = (from, to) => fs.copyFileSync(from, path.join(id, to), fs.constants.COPYFILE_EXCL)
const libs = ['fonts/ibmplexsansthai.0.ttf', 'fonts/number.ttf', 'gsap.min.js']
for (const file of libs) fs.accessSync(path.join(source, file))
fs.mkdirSync(id)
fs.mkdirSync(path.join(id, 'assets/fonts'), {recursive:true})
for (const file of libs) copy(path.join(source, file), 'assets/' + file)
for (const file of ['film.js', 'render.cjs', 'data.js']) copy(path.join(skill,'assets',file), file)
const cfg = {id, company, seconds:+seconds, draft:true, logo:null, score:null}
const music = path.join(source,'score-113.wav')
if (!noAudio && +seconds <= 113 && fs.existsSync(music)) {
  cfg.score = 'assets/score.wav'
  if (+seconds === 113) copy(music, cfg.score)
  else {
    // The opening is very quiet. For short cuts take the established groove instead.
    const short = +seconds < 15
    const fade = (short ? 'afade=t=in:st=0:d=0.12,' : '') + 'afade=t=out:st=' + (+seconds-1) + ':d=1'
    execFileSync('ffmpeg', ['-v','error','-n','-ss',short?'12':'0','-i',music,'-t',seconds,
      '-af',fade,'-ar','48000','-ac','2',path.join(id,cfg.score)])
  }
} else if (!noAudio) console.warn('No matching score. Add a local mix and set EP.score before a scored delivery.')
const write = (file, content) => fs.writeFileSync(path.join(id,file), content, {flag:'wx'})
write('episode.js','const EP = ' + JSON.stringify(cfg,null,2) + '\n' +
  fs.readFileSync(path.join(skill,'assets','shots.js'),'utf8'))
write('package.json', JSON.stringify({name:id, private:true, scripts:{
  proof:'node render.cjs',check:'npx --yes hyperframes@0.10.67 check --json',
  movie:'node render.cjs --movie', verify:'node render.cjs --verify'
},dependencies:{'@napi-rs/canvas':'1.2.1'}},null,2)+'\n')
console.log('Created '+id+'. Run node render.cjs inside it to generate index.html and storyboard.html.')
