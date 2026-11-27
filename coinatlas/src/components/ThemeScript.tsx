// Inline script that runs before hydration to set the theme class.
// Stored values: 'light' | 'dark'. No value = follow system.
export default function ThemeScript() {
  const code = `
(function(){
  try {
    var stored = localStorage.getItem('coinatlas-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if (!stored) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var apply = function(e){
        if (!localStorage.getItem('coinatlas-theme')) {
          document.documentElement.classList.toggle('dark', e.matches);
        }
      };
      if (mq.addEventListener) mq.addEventListener('change', apply);
      else if (mq.addListener) mq.addListener(apply);
    }
  } catch(e) {}
})();
`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
