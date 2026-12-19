// The private editor hosts the collection in a frame after GitHub authorization.
// Only paper IDs and tag data cross the frame boundary. GitHub credentials stay on the Mac.
const editorOrigin = 'http://127.0.0.1:41837';
const autoEdit = 'jun.collection.autoEdit';

// This preference only starts GitHub OAuth. The editor checks the account and
// repository access independently before it can return an editable collection.
export function openEditor() {
  if (window.top !== window || location.origin !== 'https://llm4protein.github.io') return false;
  if (location.hash === '#reader') {
    history.replaceState(null, '', location.pathname + location.search);
    return false;
  }
  if (new URLSearchParams(location.search).get('view') === 'read') return false;

  const paired = location.hash === '#enable-editor' && document.referrer === editorOrigin + '/';
  try {
    if (paired) localStorage.setItem(autoEdit, '1');
    if (!paired && localStorage.getItem(autoEdit) !== '1') return false;
  } catch {
    if (!paired) return false;
  }
  location.replace(editorOrigin + (paired ? '/ready' : '/collection'));
  return true;
}

function request(action, change) {
  return new Promise((resolve, reject) => {
    const {port1, port2} = new MessageChannel();
    const timer = setTimeout(() => {
      port1.close();
      reject(new Error('timeout'));
    }, 60000);
    port1.onmessage = ({data}) => {
      clearTimeout(timer);
      port1.close();
      if (data.error) reject(new Error(data.error));
      else if (data.owner !== 19902238 || !data.tags) reject(new Error('owner'));
      else resolve(data.tags);
    };
    window.parent.postMessage({action, change}, editorOrigin, [port2]);
  });
}

export async function connectOwner() {
  if (window.parent === window || location.hash !== '#editor') return null;
  const tags = await request('open');
  for (const link of document.querySelectorAll('header a')) link.target = '_top';
  return {
    tags,
    save(paper, before, after) {
      return request('save', {id: paper.id, before, after});
    }
  };
}
