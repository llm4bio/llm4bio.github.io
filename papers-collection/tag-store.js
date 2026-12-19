// The private editor hosts the collection in a frame after GitHub authorization.
// Only paper IDs and tag data cross the frame boundary. GitHub credentials stay on the Mac.
const editorOrigin = 'http://127.0.0.1:41837';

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
  return {
    tags: await request('open'),
    save(paper, before, after) {
      return request('save', {id: paper.id, before, after});
    }
  };
}
