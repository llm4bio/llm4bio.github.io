// The private editor hosts the collection in a frame after GitHub authorization.
// The frame exchanges collection data only. GitHub credentials stay on the Mac.
const editorOrigin = 'http://127.0.0.1:41837';
const autoEdit = 'collection.autoEdit';
export const isRefs = document.body.dataset.collection === 'refs';

// This preference only starts GitHub OAuth. The editor checks the account and
// repository access independently before it can return an editable collection.
export function openEditor() {
  if (window.top !== window || location.origin !== 'https://llm4bio.github.io') return false;
  if (location.hash === '#reader') {
    history.replaceState(null, '', location.pathname + location.search);
    return false;
  }
  if (new URLSearchParams(location.search).get('view') === 'read') return false;

  const paired = location.hash === '#enable-editor' && document.referrer === editorOrigin + '/';
  try {
    if (paired) localStorage.setItem('llm4bio.' + autoEdit, '1');
    if (!paired && readPreference(localStorage, autoEdit) !== '1') return false;
  } catch {
    if (!paired) return false;
  }
  let navigation = '';
  if (isRefs) navigation = '?refs=1';
  else if (document.querySelector('header nav')) navigation = '?nav=1';
  location.replace(editorOrigin + (paired ? '/ready' : '/collection') + navigation);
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
      else if (data.owner !== 19902238) reject(new Error('owner'));
      else if (action === 'read' ? data.read !== change.id : !data.tags || !data.entries) reject(new Error('response'));
      else resolve(data);
    };
    window.parent.postMessage({action, change}, editorOrigin, [port2]);
  });
}

export async function connectOwner() {
  if (window.parent === window || location.hash !== '#editor') return null;
  const collection = await request('open');
  for (const link of document.querySelectorAll('header a')) link.target = '_top';
  return {
    ...collection,
    otherCollection: editorOrigin + (isRefs ? '/collection' : '/collection?refs=1'),
    unread: new Set(collection.unread),
    markRead(id) {
      return request('read', {id});
    },
    save(paper, before, after, moveTo) {
      return request('save', {id: paper.id, before, after, moveTo});
    },
    remove(paper, expectedTags) {
      return request('delete', {id: paper.id, title: paper.title, expectedTags});
    }
  };
}
