// Calls the admin API and sends the visitor to login when the session ends.
export default async function api(url, method = 'GET', body) {
  const isFile = body instanceof Blob;
  const res = await fetch(url, {
    method,
    headers: body && { 'Content-Type': isFile ? body.type : 'application/json' },
    body: isFile ? body : body && JSON.stringify(body),
  });
  if (res.status === 401 && !url.endsWith('/login')) window.location.assign('/admin/login');
  const data = await res.json();
  if (!res.ok) throw new Error(data.fields?.[0]?.message || data.error || 'Request failed');
  return data;
}
