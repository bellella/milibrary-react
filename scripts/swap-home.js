// 빌드 뒤 첫 화면을 바꾼다: 새 첫 화면(public/home.html)을 index.html로, React 앱은 app.html로.
// /milibrary, /design, /example1~4는 폴더마다 앱 사본(index.html)을 두어 어떤 서버 설정에서도 React 앱이 열리게 한다.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'build');
const app = fs.readFileSync(path.join(dir, 'index.html'));
fs.writeFileSync(path.join(dir, 'app.html'), app);
for (const page of ['milibrary', 'design', 'example1', 'example2', 'example3', 'example4']) {
  fs.mkdirSync(path.join(dir, page), { recursive: true });
  fs.writeFileSync(path.join(dir, page, 'index.html'), app);
}
fs.renameSync(path.join(dir, 'home.html'), path.join(dir, 'index.html'));
console.log('home: build/index.html = 새 첫 화면, 나머지 주소 = React 앱');
