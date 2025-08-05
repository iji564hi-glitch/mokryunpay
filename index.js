addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  return new Response('mokryunpay 중앙서버 작동중!', {
    headers: { 'content-type': 'text/plain' },
  })
}
